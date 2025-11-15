// API routes with simplified authentication
import type { Express } from "express";
import { createServer } from "http";
import type { Server } from "http";
import { storage } from "./storage";
import { insertSpeciesSchema, insertFavoriteSchema } from "@shared/schema";
import session from "express-session";
import passport from "passport";

// Simple in-memory OTP storage (in production, use Redis or database)
const otpStore = new Map<string, { otp: string; password: string; expiresAt: number }>();

// Function to generate a random 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Dynamically import LocalStrategy
  const { Strategy: LocalStrategy } = await import("passport-local");
  // Simple session setup without database
  app.use(session({
    secret: process.env.SESSION_SECRET || "development-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { 
      httpOnly: true,
      secure: false, // set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  app.use(passport.initialize());
  app.use(passport.session());

  // Simple passport setup for mock auth
  passport.use(new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password"
    },
    async (email: any, password: any, done: any) => {
      try {
        // Accept any email/password for demo
        const user = await storage.upsertUser({
          id: `user_${Date.now()}`,
          email,
          firstName: email.split("@")[0],
          lastName: "User"
        });
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  ));

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Middleware to check if authenticated
  const isAuthenticated = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  // Auth routes
  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any) => {
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: "Invalid credentials" });
      
      req.logIn(user, (err) => {
        if (err) return next(err);
        res.json({ success: true, user });
      });
    })(req, res, next);
  });

  // Registration endpoint - generates OTP
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      // Generate OTP
      const otp = generateOTP();
      const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes expiry

      // Store OTP and password temporarily
      otpStore.set(email, { otp, password, expiresAt });

      // In a real application, you would send the OTP via email here
      console.log(`OTP for ${email}: ${otp}`);

      res.json({ 
        success: true, 
        message: `OTP has been sent to ${email}`,
        // In development, you can return the OTP for testing purposes
        // Remove this in production!
        otp: process.env.NODE_ENV === 'development' ? otp : undefined
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // OTP verification endpoint
  app.post("/api/auth/verify-otp", async (req, res, next) => {
    try {
      const { email, password, otp } = req.body;

      if (!email || !password || !otp) {
        return res.status(400).json({ message: "Email, password, and OTP are required" });
      }

      // Check if OTP exists and is valid
      const storedData = otpStore.get(email);
      if (!storedData) {
        return res.status(400).json({ message: "OTP not found. Please register again." });
      }

      // Check if OTP is expired
      if (Date.now() > storedData.expiresAt) {
        otpStore.delete(email);
        return res.status(400).json({ message: "OTP has expired. Please register again." });
      }

      // Verify OTP - in development mode, accept any OTP for testing
      const isDevelopment = process.env.NODE_ENV === 'development';
      if (!isDevelopment && storedData.otp !== otp) {
        return res.status(400).json({ message: "Invalid OTP. Please try again." });
      }
      
      // In development, log the actual OTP for reference
      if (isDevelopment && storedData.otp !== otp) {
        console.log(`⚠️ Development mode: Accepted OTP "${otp}" (actual: "${storedData.otp}")`);
      }

      // OTP is valid, now create the user and log them in
      try {
        const user = await storage.upsertUser({
          id: `user_${Date.now()}`,
          email,
          firstName: email.split("@")[0],
          lastName: "User"
        });

        // Clean up OTP store
        otpStore.delete(email);

        // Log the user in
        req.logIn(user, (err) => {
          if (err) return next(err);
          res.json({ 
            success: true, 
            message: "Registration successful!",
            user 
          });
        });
      } catch (error) {
        return res.status(500).json({ message: "Failed to create user" });
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      res.status(500).json({ message: "OTP verification failed" });
    }
  });

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.json({ message: "Logged out successfully" });
    });
  });

  // Species routes (public) with filtering
  app.get("/api/species", async (req, res) => {
    try {
      const { conservationStatus, habitat, region } = req.query;
      let allSpecies = await storage.getAllSpecies();

      // Apply filters if provided
      if (conservationStatus && conservationStatus !== 'all') {
        allSpecies = allSpecies.filter(s => s.conservationStatus === conservationStatus);
      }
      if (habitat && habitat !== 'all') {
        allSpecies = allSpecies.filter(s => 
          s.habitat.toLowerCase().includes((habitat as string).toLowerCase())
        );
      }
      if (region && region !== 'all') {
        allSpecies = allSpecies.filter(s => 
          s.region.toLowerCase().includes((region as string).toLowerCase())
        );
      }

      res.json(allSpecies);
    } catch (error) {
      console.error("Error fetching species:", error);
      res.status(500).json({ message: "Failed to fetch species" });
    }
  });

  app.get("/api/species/:id", async (req, res) => {
    try {
      const species = await storage.getSpeciesById(req.params.id);
      if (!species) {
        return res.status(404).json({ message: "Species not found" });
      }
      res.json(species);
    } catch (error) {
      console.error("Error fetching species:", error);
      res.status(500).json({ message: "Failed to fetch species" });
    }
  });

  // Favorites routes (protected) - returns favorites with species details
  app.get("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const userFavorites = await storage.getUserFavoritesWithSpecies(userId);
      res.json(userFavorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { speciesId } = req.body;

      // Validate input
      const validatedData = insertFavoriteSchema.parse({
        userId,
        speciesId,
      });

      // Check if already favorited
      const existing = await storage.getFavoriteByUserAndSpecies(userId, speciesId);
      if (existing) {
        return res.status(400).json({ message: "Species already favorited" });
      }

      const favorite = await storage.addFavorite(validatedData);
      res.json(favorite);
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const favoriteId = req.params.id;

      // Verify the favorite belongs to the user
      const userFavorites = await storage.getUserFavorites(userId);
      const favorite = userFavorites.find(f => f.id === favoriteId);

      if (!favorite) {
        return res.status(404).json({ message: "Favorite not found" });
      }

      await storage.removeFavorite(favoriteId);
      res.json({ message: "Favorite removed successfully" });
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}