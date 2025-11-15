// Import all species images using the @assets alias
import elephantImg from "@assets/generated_images/African_Elephant_in_Savanna_87209507.png";
import tigerImg from "@assets/generated_images/Bengal_Tiger_Portrait_3e19121b.png";
import pandaImg from "@assets/generated_images/Giant_Panda_with_Bamboo_ce540d94.png";
import turtleImg from "@assets/generated_images/Green_Sea_Turtle_Underwater_d1cddf5d.png";
import gorillaImg from "@assets/generated_images/Mountain_Gorilla_Portrait_79e30c3a.png";
import leopardImg from "@assets/generated_images/Snow_Leopard_on_Mountain_29e5e2de.png";
import orangutanImg from "@assets/generated_images/Bornean_Orangutan_in_Trees_0bc4dcf3.png";
import whaleImg from "@assets/generated_images/Blue_Whale_Underwater_843080e9.png";
import polarBearImg from "@assets/generated_images/Polar_Bear_on_Ice_4d882f40.png";

// Map species IDs to their imported images
export const speciesImages: Record<string, string> = {
  "elephant-001": elephantImg,
  "tiger-001": tigerImg,
  "panda-001": pandaImg,
  "turtle-001": turtleImg,
  "gorilla-001": gorillaImg,
  "leopard-001": leopardImg,
  "orangutan-001": orangutanImg,
  "whale-001": whaleImg,
  "polarbear-001": polarBearImg,
};

// Get image for a species (fallback to a placeholder if not found)
export function getSpeciesImage(speciesId: string): string {
  return speciesImages[speciesId] || "";
}
