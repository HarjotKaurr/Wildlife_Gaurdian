import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { SpeciesCard } from "@/components/SpeciesCard";
import { SpeciesModal } from "@/components/SpeciesModal";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Species, Favorite } from "@shared/schema";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [conservationFilter, setConservationFilter] = useState("all");
  const [habitatFilter, setHabitatFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [togglingFavoriteId, setTogglingFavoriteId] = useState<string | null>(null);
  const [sponsoredSpecies, setSponsoredSpecies] = useState<Set<string>>(
    new Set(JSON.parse(localStorage.getItem('sponsoredSpecies') || '[]'))
  );

  // Fetch filtered species from backend
  const { data: speciesList = [], isLoading: isLoadingSpecies } = useQuery<Species[]>({
    queryKey: ["/api/species", conservationFilter, habitatFilter, regionFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (conservationFilter !== 'all') params.append('conservationStatus', conservationFilter);
      if (habitatFilter !== 'all') params.append('habitat', habitatFilter);
      if (regionFilter !== 'all') params.append('region', regionFilter);
      
      const response = await fetch(`/api/species?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch species');
      return response.json();
    },
  });

  // Fetch user's favorites with species details
  const { data: favorites = [] } = useQuery<(Favorite & { species: Species })[]>({
    queryKey: ["/api/favorites"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation({
    mutationFn: async (speciesId: string) => {
      setTogglingFavoriteId(speciesId);
      const isFavorite = favorites.some((f) => f.speciesId === speciesId);
      
      if (isFavorite) {
        const favorite = favorites.find((f) => f.speciesId === speciesId);
        await apiRequest("DELETE", `/api/favorites/${favorite?.id}`, undefined);
      } else {
        await apiRequest("POST", "/api/favorites", { speciesId });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      setTogglingFavoriteId(null);
    },
    onError: (error: Error) => {
      setTogglingFavoriteId(null);
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update favorites. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Species are already filtered by backend, no need for client-side filtering
  const filteredSpecies = speciesList;

  const handleViewProfile = (species: Species) => {
    setSelectedSpecies(species);
    setIsModalOpen(true);
  };

  const handleToggleFavorite = (speciesId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to save favorites.",
        variant: "default",
      });
      return;
    }
    toggleFavoriteMutation.mutate(speciesId);
  };

  const handleSponsor = (speciesId: string) => {
    const newSponsored = new Set(sponsoredSpecies);
    newSponsored.add(speciesId);
    setSponsoredSpecies(newSponsored);
    localStorage.setItem('sponsoredSpecies', JSON.stringify(Array.from(newSponsored)));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        conservationFilter={conservationFilter}
        habitatFilter={habitatFilter}
        regionFilter={regionFilter}
        onConservationChange={setConservationFilter}
        onHabitatChange={setHabitatFilter}
        onRegionChange={setRegionFilter}
      />

      <main className="container mx-auto px-4 py-8">
        {isLoadingSpecies ? (
          <div className="text-center py-20">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading species...</p>
          </div>
        ) : filteredSpecies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              No species found matching your filters.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Try adjusting your filter criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-species">
            {filteredSpecies.map((species) => (
              <SpeciesCard
                key={species.id}
                species={species}
                isFavorite={favorites.some((f) => f.speciesId === species.id)}
                onToggleFavorite={() => handleToggleFavorite(species.id)}
                onViewProfile={() => handleViewProfile(species)}
                isTogglingFavorite={togglingFavoriteId === species.id}
                isSponsored={sponsoredSpecies.has(species.id)}
              />
            ))}
          </div>
        )}
      </main>

      <SpeciesModal
        species={selectedSpecies}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isSponsored={selectedSpecies ? sponsoredSpecies.has(selectedSpecies.id) : false}
        onSponsor={() => selectedSpecies && handleSponsor(selectedSpecies.id)}
      />
    </div>
  );
}
