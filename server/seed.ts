// Seed script to populate the database with endangered species
import { db } from "./db";
import { species } from "@shared/schema";

// Image paths for species (served from frontend via @assets alias)
const elephantImg = "/attached_assets/generated_images/African_Elephant_in_Savanna_87209507.png";
const tigerImg = "/attached_assets/generated_images/Bengal_Tiger_Portrait_3e19121b.png";
const pandaImg = "/attached_assets/generated_images/Giant_Panda_with_Bamboo_ce540d94.png";
const turtleImg = "/attached_assets/generated_images/Green_Sea_Turtle_Underwater_d1cddf5d.png";
const gorillaImg = "/attached_assets/generated_images/Mountain_Gorilla_Portrait_79e30c3a.png";
const leopardImg = "/attached_assets/generated_images/Snow_Leopard_on_Mountain_29e5e2de.png";
const orangutanImg = "/attached_assets/generated_images/Bornean_Orangutan_in_Trees_0bc4dcf3.png";
const whaleImg = "/attached_assets/generated_images/Blue_Whale_Underwater_843080e9.png";
const polarBearImg = "/attached_assets/generated_images/Polar_Bear_on_Ice_4d882f40.png";

const speciesData = [
  {
    id: "elephant-001",
    name: "African Elephant",
    scientificName: "Loxodonta africana",
    conservationStatus: "Endangered",
    habitat: "African Savanna",
    region: "East & Southern Africa",
    population: "415,000",
    primaryThreats: "Poaching, Habitat Loss",
    conservationPartner: "World Wildlife Fund (WWF)",
    description: "African elephants are the largest land animals on Earth. They play a crucial role in maintaining the biodiversity of their ecosystems by dispersing seeds and creating water holes. Despite their size, these gentle giants face severe threats from ivory poaching and human-wildlife conflict. Your sponsorship helps fund anti-poaching patrols and community education programs.",
    imageUrl: elephantImg,
    sponsorshipTier: "Silver",
    monthlyImpact: "$50 supports anti-poaching patrols for one week",
  },
  {
    id: "tiger-001",
    name: "Bengal Tiger",
    scientificName: "Panthera tigris tigris",
    conservationStatus: "Endangered",
    habitat: "Tropical Forest",
    region: "Indian Subcontinent",
    population: "2,500",
    primaryThreats: "Poaching, Habitat Fragmentation",
    conservationPartner: "Wildlife Conservation Society",
    description: "Bengal tigers are apex predators that help maintain the balance of their forest ecosystems. With fewer than 2,500 remaining in the wild, they face critical threats from poaching for their body parts and loss of prey species. Conservation efforts focus on protecting forest corridors and reducing human-tiger conflict in border communities.",
    imageUrl: tigerImg,
    sponsorshipTier: "Gold",
    monthlyImpact: "$100 funds habitat corridor protection",
  },
  {
    id: "panda-001",
    name: "Giant Panda",
    scientificName: "Ailuropoda melanoleuca",
    conservationStatus: "Vulnerable",
    habitat: "Bamboo Forest",
    region: "Central China",
    population: "1,864",
    primaryThreats: "Habitat Loss, Low Birth Rate",
    conservationPartner: "WWF International",
    description: "Giant pandas are conservation icons and umbrella species—protecting them helps preserve entire ecosystems. Recent conservation efforts have upgraded their status from Endangered to Vulnerable, but they still depend on bamboo forests that are fragmented by human development. Your support helps maintain protected reserves and wildlife corridors.",
    imageUrl: pandaImg,
    sponsorshipTier: "Silver",
    monthlyImpact: "$50 protects 10 acres of bamboo forest",
  },
  {
    id: "turtle-001",
    name: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    conservationStatus: "Endangered",
    habitat: "Coastal Waters",
    region: "Tropical & Subtropical Oceans",
    population: "Unknown (declining)",
    primaryThreats: "Fishing Nets, Plastic Pollution",
    conservationPartner: "Ocean Conservancy",
    description: "Green sea turtles are vital to ocean health, grazing on seagrass beds and helping maintain coral reef ecosystems. They face threats from accidental capture in fishing gear, marine plastic pollution, and loss of nesting beaches. Conservation efforts include protecting nesting sites and working with fishing communities to use turtle-safe equipment.",
    imageUrl: turtleImg,
    sponsorshipTier: "Bronze",
    monthlyImpact: "$25 protects nesting beaches from disturbance",
  },
  {
    id: "gorilla-001",
    name: "Mountain Gorilla",
    scientificName: "Gorilla beringei beringei",
    conservationStatus: "Endangered",
    habitat: "Mountain Forest",
    region: "Central Africa (Uganda, Rwanda, DRC)",
    population: "1,063",
    primaryThreats: "Habitat Loss, Poaching, Disease",
    conservationPartner: "Dian Fossey Gorilla Fund",
    description: "Mountain gorillas are one of conservation's greatest success stories—their population has slowly increased thanks to intensive protection efforts. These gentle primates live in high-altitude forests and face threats from habitat encroachment and disease transmission from humans. Ecotourism and ranger patrols are key to their survival.",
    imageUrl: gorillaImg,
    sponsorshipTier: "Gold",
    monthlyImpact: "$100 funds ranger patrols and veterinary care",
  },
  {
    id: "leopard-001",
    name: "Snow Leopard",
    scientificName: "Panthera uncia",
    conservationStatus: "Vulnerable",
    habitat: "Mountain Ranges",
    region: "Central & South Asia",
    population: "4,000-6,500",
    primaryThreats: "Poaching, Climate Change",
    conservationPartner: "Snow Leopard Trust",
    description: "Known as the 'ghost of the mountains,' snow leopards inhabit some of the most remote and harsh terrain on Earth. Climate change is reducing their alpine habitat, while retaliatory killings occur when they prey on livestock. Conservation work focuses on community-based livestock insurance programs and reducing human-wildlife conflict.",
    imageUrl: leopardImg,
    sponsorshipTier: "Silver",
    monthlyImpact: "$50 supports community livestock programs",
  },
  {
    id: "orangutan-001",
    name: "Bornean Orangutan",
    scientificName: "Pongo pygmaeus",
    conservationStatus: "Critically Endangered",
    habitat: "Tropical Rainforest",
    region: "Borneo",
    population: "104,700",
    primaryThreats: "Palm Oil Plantations, Illegal Pet Trade",
    conservationPartner: "Orangutan Foundation International",
    description: "Bornean orangutans are critically endangered great apes that share 97% of our DNA. Massive deforestation for palm oil production has destroyed 80% of their habitat in the past 20 years. Rehabilitation centers rescue orphaned orangutans, while forest protection programs work to preserve remaining primary rainforest.",
    imageUrl: orangutanImg,
    sponsorshipTier: "Gold",
    monthlyImpact: "$100 rescues and rehabilitates orphaned orangutans",
  },
  {
    id: "whale-001",
    name: "Blue Whale",
    scientificName: "Balaenoptera musculus",
    conservationStatus: "Endangered",
    habitat: "Open Ocean",
    region: "All Major Oceans",
    population: "10,000-25,000",
    primaryThreats: "Ship Strikes, Climate Change",
    conservationPartner: "Marine Conservation Institute",
    description: "Blue whales are the largest animals ever known to have lived on Earth. Once hunted to near extinction, they are slowly recovering but still face threats from ship collisions, ocean noise pollution, and declining krill populations due to climate change. Conservation efforts include shipping lane modifications and marine protected areas.",
    imageUrl: whaleImg,
    sponsorshipTier: "Gold",
    monthlyImpact: "$100 funds ocean research and protection zones",
  },
  {
    id: "polarbear-001",
    name: "Polar Bear",
    scientificName: "Ursus maritimus",
    conservationStatus: "Vulnerable",
    habitat: "Arctic Sea Ice",
    region: "Arctic Circle",
    population: "22,000-31,000",
    primaryThreats: "Climate Change, Sea Ice Loss",
    conservationPartner: "Polar Bears International",
    description: "Polar bears are iconic symbols of climate change impacts. As Arctic sea ice melts earlier and forms later each year, these apex predators have less time to hunt seals—their primary food source. This leads to malnutrition and reduced reproduction rates. Conservation focuses on climate action and protecting critical denning areas.",
    imageUrl: polarBearImg,
    sponsorshipTier: "Silver",
    monthlyImpact: "$50 supports Arctic habitat monitoring",
  },
];

async function seed() {
  console.log("Seeding database with endangered species...");

  try {
    // Insert all species
    for (const speciesItem of speciesData) {
      await db
        .insert(species)
        .values(speciesItem)
        .onConflictDoNothing();
      console.log(`✓ Added ${speciesItem.name}`);
    }

    console.log("\n✅ Database seeded successfully!");
    console.log(`Total species: ${speciesData.length}`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }

  process.exit(0);
}

seed();
