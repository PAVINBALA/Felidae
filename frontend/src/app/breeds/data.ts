export const breedList = [
  { id: "01", name: "Persian", traits: "GENTLE · INDOOR · LOYAL", slug: "persian", image: "1495360010541-f48722b34f7d" },
  { id: "02", name: "Siamese", traits: "VOCAL · SOCIAL · ACTIVE", slug: "siamese", image: "1513245543132-31f507417b26" },
  { id: "03", name: "Maine Coon", traits: "GENTLE GIANT · PLAYFUL", slug: "maine-coon", image: "/breeds/maine-coon.png" },
  { id: "04", name: "Bengal", traits: "WILD TRACES · ENERGETIC", slug: "bengal", image: "/breeds/bengal.png" },
  { id: "05", name: "Ragdoll", relative: true, traits: "DOCILE · AFFECTIONATE", slug: "ragdoll", image: "/breeds/ragdoll.png" },
  { id: "06", name: "Scottish Fold", traits: "SWEET · ADAPTABLE", slug: "scottish-fold", image: "1574158622682-e40e69881006" },
  { id: "07", name: "Sphynx", traits: "WARM · VELVET · DEVOTED", slug: "sphynx", image: "/breeds/sphynx.png" },
  { id: "08", name: "Abyssinian", traits: "CURIOUS · ACTIVE · SMART", slug: "abyssinian", image: "1514888286974-6c03e2ca1dba" },
];

export const breedDetails: Record<string, any> = {
  "persian": {
    hero: "1495360010541-f48722b34f7d",
    images: ["1514888286974-6c03e2ca1dba", "1543852786-1cf6624b9987", "1513360371669-4adf3dd7dff8", "1573865526739-10659fec78a5", "1511044568932-338cba0ad803"],
    sections: [
      { title: "ORIGIN", content: "A lineage carved not from stone, but from starlight. Originating in the cradle of civilization, their quiet grace has enchanted royalty for millennia." },
      { title: "PERSONALITY", content: "A gentle contradiction. They require no words, yet they converse in slow blinks and soft trills. Independence combined with quiet devotion." },
      { title: "GROOMING", content: "The ritual of the brush. Their coats are spun dusk, demanding gentle hands and patience. It is an act of trust, not merely maintenance." },
      { title: "DIET", content: "Nourishment for the nocturnal aristocrat. Lean proteins and pure water, honoring the instincts that lie dormant within their refined frame." },
      { title: "HEALTH", content: "A sturdy vessel for a quiet soul. Routine care and attentive observation ensure their eternal grace remains uninterrupted." }
    ]
  },
  "siamese": {
    hero: "1513245543132-31f507417b26",
    images: ["1543852786-1cf6624b9987", "1495360010541-f48722b34f7d", "1514888286974-6c03e2ca1dba", "1511044568932-338cba0ad803", "1573865526739-10659fec78a5"],
    sections: [
      { title: "ORIGIN", content: "Ancient temple guardians from the kingdom of Siam. Their striking blue eyes hold the wisdom of forgotten dynasties." },
      { title: "PERSONALITY", content: "Loud, loyal, and unapologetically present. They do not merely exist in a room; they narrate its every unfolding moment." },
      { title: "GROOMING", content: "A sleek, close-lying coat that requires little more than the stroke of a hand to maintain its satin-like sheen." },
      { title: "DIET", content: "Fuel for an active mind and body. High-protein diets keep their slender, muscular frames agile and ready for conversation." },
      { title: "HEALTH", content: "A robust breed with a long lifespan, though their active nature requires regular stimulation to maintain a healthy spirit." }
    ]
  },
  "maine-coon": {
    hero: "/breeds/maine-coon.png",
    images: ["1511044568932-338cba0ad803", "1513360371669-4adf3dd7dff8", "1573865526739-10659fec78a5", "1495360010541-f48722b34f7d", "1543852786-1cf6624b9987"],
    sections: [
      { title: "ORIGIN", content: "Born of the harsh, unforgiving winters of the Northeast. They are nature’s masterpiece of survival and gentle majesty." },
      { title: "PERSONALITY", content: "The gentle giants of the feline world. A dog-like devotion wrapped in tufted ears and a tail that sweeps like a slow pendulum." },
      { title: "GROOMING", content: "Their heavy, water-resistant coat is a marvel of adaptation, requiring thorough brushing to prevent the wild from reclaiming it." },
      { title: "DIET", content: "A large frame demands substantial, high-quality sustenance to support their muscular build and boundless energy." },
      { title: "HEALTH", content: "Sturdy and resilient, built to withstand the cold, though their grand size requires mindful attention to their joints." }
    ]
  },
  "bengal": {
    hero: "/breeds/bengal.png",
    images: ["1514888286974-6c03e2ca1dba", "1511044568932-338cba0ad803", "1495360010541-f48722b34f7d", "1543852786-1cf6624b9987", "1513360371669-4adf3dd7dff8"],
    sections: [
      { title: "ORIGIN", content: "A whisper of the jungle brought into the living room. The perfect marriage of the wild Asian leopard cat and domestic warmth." },
      { title: "PERSONALITY", content: "A restless spirit. They are acrobats and explorers, bringing an untamed, kinetic energy to every corner of their domain." },
      { title: "GROOMING", content: "Their pelt-like coat shines with a natural glitter, requiring little grooming but rewarding any touch with an impossibly soft texture." },
      { title: "DIET", content: "High-protein fuel is non-negotiable. They burn energy like wildfire and require a diet that matches their wild ancestry." },
      { title: "HEALTH", content: "Athletic and robust. A healthy Bengal is a blur of motion; stagnation is their only true ailment." }
    ]
  },
  "ragdoll": {
    hero: "/breeds/ragdoll.png",
    images: ["1573865526739-10659fec78a5", "1495360010541-f48722b34f7d", "1543852786-1cf6624b9987", "1514888286974-6c03e2ca1dba", "1511044568932-338cba0ad803"],
    sections: [
      { title: "ORIGIN", content: "A relatively modern creation, born of a desire for absolute placidity and striking beauty in equal measure." },
      { title: "PERSONALITY", content: "They do not resist gravity; they surrender to it. Pick them up, and they melt into your arms in an act of total, unhesitating trust." },
      { title: "GROOMING", content: "A semi-long coat that lacks an undercoat, meaning it mats less easily but still requires the rhythmic meditation of a weekly brush." },
      { title: "DIET", content: "They tend toward a relaxed lifestyle, so careful portioning is required to maintain their grand, but not heavy, physique." },
      { title: "HEALTH", content: "Generally hearty, though their absolute lack of street-smarts means they are strictly sovereigns of the indoor kingdom." }
    ]
  },
  "scottish-fold": {
    hero: "1574158622682-e40e69881006",
    images: ["1513360371669-4adf3dd7dff8", "1511044568932-338cba0ad803", "1573865526739-10659fec78a5", "1495360010541-f48722b34f7d", "1514888286974-6c03e2ca1dba"],
    sections: [
      { title: "ORIGIN", content: "A spontaneous twist of genetics in a Scottish barn produced an owl-like expression that captivated the world." },
      { title: "PERSONALITY", content: "Sweet, adaptable, and surprisingly laid-back. They observe the world with wide-eyed wonder and folded ears." },
      { title: "GROOMING", content: "Whether shorthaired or longhaired, their dense coat requires regular care to remove loose hair and maintain its plush feel." },
      { title: "DIET", content: "Standard, high-quality fare. They are not overly demanding, but appreciate consistency and calm during meals." },
      { title: "HEALTH", content: "The genetic mutation that folds their ears requires careful breeding and monitoring to ensure their cartilage and bones remain healthy." }
    ]
  },
  "sphynx": {
    hero: "/breeds/sphynx.png",
    images: ["1543852786-1cf6624b9987", "1514888286974-6c03e2ca1dba", "1511044568932-338cba0ad803", "1513360371669-4adf3dd7dff8", "1573865526739-10659fec78a5"],
    sections: [
      { title: "ORIGIN", content: "A happy accident of nature that revealed the striking, alien elegance usually hidden beneath layers of fur." },
      { title: "PERSONALITY", content: "Extroverted, affectionate, and constantly seeking warmth. They are velvet-skinned shadows that refuse to leave your side." },
      { title: "GROOMING", content: "The irony of the hairless cat: they require more grooming than most. Regular sponge baths are needed to remove natural oils from their skin." },
      { title: "DIET", content: "Their lack of a fur coat means their metabolism runs high to keep them warm. They require more food than a typical cat of their size." },
      { title: "HEALTH", content: "Susceptible to cold and sunburn. They are indoor dwellers who require a curated environment to thrive." }
    ]
  },
  "abyssinian": {
    hero: "1514888286974-6c03e2ca1dba",
    images: ["1495360010541-f48722b34f7d", "1543852786-1cf6624b9987", "1573865526739-10659fec78a5", "1511044568932-338cba0ad803", "1513360371669-4adf3dd7dff8"],
    sections: [
      { title: "ORIGIN", content: "Resembling the sacred cats of ancient Egypt, their ticked coat and elegant posture suggest a royal, sun-drenched heritage." },
      { title: "PERSONALITY", content: "Intensely curious and constantly in motion. They are the eternal kittens, investigating every change in their environment." },
      { title: "GROOMING", content: "Their short, ticked coat is low maintenance. A quick brush is usually enough, though they may see the brush as a toy rather than a tool." },
      { title: "DIET", content: "Active bodies need excellent fuel. Quality protein helps maintain their lithe, muscular build as they patrol their territory." },
      { title: "HEALTH", content: "Generally healthy and active, but their fearless nature sometimes leads to accidental bumps and bruises." }
    ]
  }
};
