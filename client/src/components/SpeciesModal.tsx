import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Species } from "@shared/schema";
import { getSpeciesImage } from "@/lib/speciesImages";

interface SpeciesModalProps {
  species: Species | null;
  isOpen: boolean;
  onClose: () => void;
  isSponsored: boolean;
  onSponsor: () => void;
}

export function SpeciesModal({ species, isOpen, onClose, isSponsored, onSponsor }: SpeciesModalProps) {
  if (!species) return null;

  const handleSponsor = () => {
    // Redirect to external link (user will change this later)
    window.open("https://support.wwf.org.uk/adopt-a-panda", "_blank");
    // Mark as sponsored
    onSponsor();
  };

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-species-profile">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold" data-testid="text-modal-title">
            Species Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Species Image */}
          <div className="w-full max-w-md mx-auto aspect-square rounded-md overflow-hidden bg-muted">
            <img
              src={getSpeciesImage(species.id)}
              alt={species.name}
              className="w-full h-full object-cover"
              data-testid="img-modal-species"
            />
          </div>

          {/* Species Info */}
          <div className="space-y-4">
            {/* Common Name */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Common Name:</h3>
              <p className="text-xl font-bold text-foreground" data-testid="text-modal-common-name">
                {species.name}
              </p>
            </div>

            {/* Scientific Name */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Scientific Name:</h3>
              <p className="text-lg italic text-foreground" data-testid="text-modal-scientific-name">
                {species.scientificName}
              </p>
            </div>

            {/* Conservation Status */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Conservation Status:</h3>
              <Badge className={`${getStatusColor(species.conservationStatus)} font-semibold`} data-testid="badge-modal-status">
                {species.conservationStatus}
              </Badge>
            </div>

            {/* Primary Habitat */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Primary Habitat:</h3>
              <p className="text-base text-foreground" data-testid="text-modal-habitat">
                {species.habitat}, {species.region}
              </p>
            </div>

            {/* Population Estimate */}
            {species.population && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Population Est.:</h3>
                <p className="text-base text-foreground" data-testid="text-modal-population">
                  ~{species.population} remaining
                </p>
              </div>
            )}

            {/* About This Species */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">About This Species:</h3>
              <p className="text-base text-foreground leading-relaxed" data-testid="text-modal-description">
                {species.description}
              </p>
            </div>

            {/* Primary Threats */}
            {species.primaryThreats && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Primary Threats:</h3>
                <p className="text-base text-foreground" data-testid="text-modal-threats">
                  {species.primaryThreats}
                </p>
              </div>
            )}

            {/* Conservation Partner */}
            {species.conservationPartner && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Conservation Partner:</h3>
                <p className="text-base text-foreground" data-testid="text-modal-partner">
                  {species.conservationPartner}
                </p>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-modal-cancel"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSponsor}
            data-testid="button-modal-sponsor"
            variant={isSponsored ? "secondary" : "default"}
            disabled={isSponsored}
          >
            {isSponsored ? "Sponsored" : "Sponsor Now"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
