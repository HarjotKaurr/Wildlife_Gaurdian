import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Leaf, Shield, Heart, Globe } from "lucide-react";
import { LoginModal } from "@/components/LoginModal";
import { RegisterModal } from "@/components/RegisterModal";
import { OTPModal } from "@/components/OTPModal";

export default function Landing() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  const [otpPassword, setOtpPassword] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <Leaf className="w-16 h-16 text-[#4a7c59]" />
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-[#4a7c59]">WILDLIFE</span>{" "}
              <span className="text-[#6b4423]">GUARDIAN</span>
            </h1>
            <Leaf className="w-16 h-16 text-[#6b4423]" />
          </div>

          {/* Tagline */}
          <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
            Protecting Endangered Species, One Click at a Time
          </p>

          {/* Description */}
          <p className="text-lg text-foreground max-w-2xl mx-auto leading-relaxed">
            Explore the world's most endangered species, learn about conservation efforts,
            and join a global community dedicated to wildlife protection. Every action counts.
          </p>

          {/* CTA Buttons */}
          <div className="pt-6 flex gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 py-6"
              onClick={() => setShowLogin(true)}
              data-testid="button-login"
            >
              Log In
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={() => setShowRegister(true)}
              data-testid="button-register"
            >
              Register
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
          <div className="text-center space-y-4 p-6 rounded-lg hover-elevate">
            <div className="flex justify-center">
              <Shield className="w-12 h-12 text-[#4a7c59]" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Learn & Discover</h3>
            <p className="text-muted-foreground">
              Explore detailed profiles of endangered species from around the world
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-lg hover-elevate">
            <div className="flex justify-center">
              <Heart className="w-12 h-12 text-[#DC143C]" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Track Favorites</h3>
            <p className="text-muted-foreground">
              Save and follow the species you care about most
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-lg hover-elevate">
            <div className="flex justify-center">
              <Globe className="w-12 h-12 text-[#6b4423]" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Make an Impact</h3>
            <p className="text-muted-foreground">
              Support conservation partners working to protect wildlife
            </p>
          </div>
        </div>

      </div>
      
      <LoginModal 
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitchToRegister={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}
      />
      
      <RegisterModal 
        isOpen={showRegister}
        onClose={() => setShowRegister(false)}
        onSwitchToOTP={(email, password) => {
          setOtpEmail(email);
          setOtpPassword(password);
          setShowRegister(false);
          setShowOTP(true);
        }}
      />
      
      <OTPModal 
        isOpen={showOTP}
        onClose={() => setShowOTP(false)}
        email={otpEmail}
        password={otpPassword}
      />
    </div>
  );
}
