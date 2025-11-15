import { Heart, Home } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Species } from "@shared/schema";
import { getSpeciesImage } from "@/lib/speciesImages";

interface SpeciesCardProps {
  species: Species;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewProfile: () => void;
  isTogglingFavorite?: boolean;
  isSponsored?: boolean;
}

export function SpeciesCard({
  species,
  isFavorite,
  onToggleFavorite,
  onViewProfile,
  isTogglingFavorite = false,
  isSponsored = false,
}: SpeciesCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Critically Endangered":
        return "bg-conservation-critical text-white";
      case "Endangered":
        return "bg-conservation-endangered text-white";
      case "Vulnerable":
        return "bg-conservation-vulnerable text-black";
      case "Near Threatened":
        return "bg-conservation-nearThreatened text-black";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <Card className="relative overflow-visible hover-elevate" data-testid={`card-species-${species.id}`}>
      {/* Top-right controls: sponsored badge + favorite button */}
      <div className="absolute top-2 right-2 z-30 flex items-center gap-2">
        {isSponsored && (
          <div
            className="p-2 rounded-full bg-green-500/95 shadow-md"
            title="Sponsored"
            aria-hidden
          >
            <Home className="w-5 h-5 text-white" />
          </div>
        )}

        <button
          onClick={onToggleFavorite}
          disabled={isTogglingFavorite}
          className="p-2 rounded-full bg-white/95 shadow-md hover-elevate active-elevate-2 disabled:opacity-50 disabled:cursor-not-allowed"
          data-testid={`button-favorite-${species.id}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isTogglingFavorite ? (
            <div className="w-5 h-5 animate-spin rounded-full border-2 border-gray-600 border-t-transparent" />
          ) : (
            <Heart
              className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`}
            />
          )}
        </button>
      </div>

      {/* Species Image */}
      <div className="aspect-square w-full overflow-hidden bg-muted">
        <img
          src={getSpeciesImage(species.id)}
          alt={species.name}
          className="w-full h-full object-cover"
          data-testid={`img-species-${species.id}`}
        />
      </div>

      <CardContent className="p-4 space-y-2">
        {/* Species Name */}
        <h3 className="text-xl font-bold text-foreground" data-testid={`text-species-name-${species.id}`}>
          {species.name}
        </h3>

        {/* Scientific Name */}
        <p className="text-sm italic text-muted-foreground" data-testid={`text-scientific-name-${species.id}`}>
          {species.scientificName}
        </p>

        {/* Conservation Status Badge */}
        <div>
          <Badge className={`${getStatusColor(species.conservationStatus)} font-semibold`} data-testid={`badge-status-${species.id}`}>
            {species.conservationStatus}
          </Badge>
        </div>

        {/* Habitat */}
        <p className="text-sm text-foreground" data-testid={`text-habitat-${species.id}`}>
          <span className="font-semibold">Habitat:</span> {species.habitat}, {species.region}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={onViewProfile}
          data-testid={`button-view-species-${species.id}`}
        >
          View Species
        </Button>
      </CardFooter>
    </Card>
  );
}
