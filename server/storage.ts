// Storage implementation with static species data and session-based favorites
import {
  type User,
  type UpsertUser,
  type Species,
  type InsertSpecies,
  type Favorite,
  type InsertFavorite,
} from "@shared/schema";
import { STATIC_SPECIES } from "./staticSpecies";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Species operations
  getAllSpecies(): Promise<Species[]>;
  getSpeciesById(id: string): Promise<Species | undefined>;
  createSpecies(species: InsertSpecies): Promise<Species>;

  // Favorites operations (stored in session)
  getUserFavorites(userId: string): Promise<Favorite[]>;
  getUserFavoritesWithSpecies(userId: string): Promise<(Favorite & { species: Species })[]>;
  addFavorite(favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(id: string): Promise<void>;
  getFavoriteByUserAndSpecies(userId: string, speciesId: string): Promise<Favorite | undefined>;
}

// In-memory storage for favorites (keyed by userId)
const favoritesStore = new Map<string, Favorite[]>();

// In-memory storage for users
const usersStore = new Map<string, User>();

export class StaticStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return usersStore.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const user: User = {
      id: userData.id || randomUUID(),
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    usersStore.set(user.id, user);
    return user;
  }

  // Species operations - all read from static data
  async getAllSpecies(): Promise<Species[]> {
    return STATIC_SPECIES;
  }

  async getSpeciesById(id: string): Promise<Species | undefined> {
    return STATIC_SPECIES.find(s => s.id === id);
  }

  async createSpecies(speciesData: InsertSpecies): Promise<Species> {
    // Not implemented - static data only
    throw new Error("Cannot create species - using static data only");
  }

  // Favorites operations - stored in memory per session
  async getUserFavorites(userId: string): Promise<Favorite[]> {
    return favoritesStore.get(userId) || [];
  }

  async getUserFavoritesWithSpecies(userId: string): Promise<(Favorite & { species: Species })[]> {
    const favorites = favoritesStore.get(userId) || [];
    return favorites
      .map(fav => {
        const species = STATIC_SPECIES.find(s => s.id === fav.speciesId);
        if (!species) return null;
        return { ...fav, species };
      })
      .filter((item): item is Favorite & { species: Species } => item !== null);
  }

  async addFavorite(favorite: InsertFavorite): Promise<Favorite> {
    const newFavorite: Favorite = {
      id: randomUUID(),
      userId: favorite.userId,
      speciesId: favorite.speciesId,
      createdAt: new Date(),
    };
    
    const userFavorites = favoritesStore.get(favorite.userId) || [];
    userFavorites.push(newFavorite);
    favoritesStore.set(favorite.userId, userFavorites);
    
    return newFavorite;
  }

  async removeFavorite(id: string): Promise<void> {
    // Find and remove the favorite from all users
    const userIds = Array.from(favoritesStore.keys());
    for (const userId of userIds) {
      const favorites = favoritesStore.get(userId);
      if (favorites) {
        const index = favorites.findIndex((f: Favorite) => f.id === id);
        if (index !== -1) {
          favorites.splice(index, 1);
          favoritesStore.set(userId, favorites);
          return;
        }
      }
    }
  }

  async getFavoriteByUserAndSpecies(
    userId: string,
    speciesId: string
  ): Promise<Favorite | undefined> {
    const userFavorites = favoritesStore.get(userId) || [];
    return userFavorites.find(f => f.speciesId === speciesId);
  }
}

export const storage = new StaticStorage();
