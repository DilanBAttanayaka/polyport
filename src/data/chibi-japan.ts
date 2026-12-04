// Extracted from Chibi Papercraft Feudal Japan portfolio configuration
export interface Asset {
  id: string;
  name: string;
  category: "characters" | "buildings" | "blocks" | "props" | "trees";
  description: string;
  tris: number;
  textures: string;
  rigged: boolean;
  animations?: string[];
  keyFeature: string;
  tag?: string;
}

export const CHARACTER_ANIMATIONS = [
  "action_pick",
  "attack",
  "land",
  "jump",
  "hit",
  "fall",
  "run",
  "walk_normal",
  "death",
  "equip/holster_weapon",
  "action_bow",
];

export const ASSET_LIST: Asset[] = [
  // Characters (12)
  {
    id: "char-samurai",
    name: "Samurai",
    category: "characters",
    description:
      "Chibi 3D warrior stylized with cardboard folds. Features pre-configured lacquer armor plates and a removable katana.",
    tris: 1420,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Detachable katana prop & stylized horn helmet",
  },
  {
    id: "char-archer",
    name: "Archer",
    category: "characters",
    description:
      "Chibi archer equipped with a low-poly yumi bow and arrow quiver mesh. Bow includes bones for animation drawing.",
    tris: 1180,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Bending bow model with rig bones",
  },
  {
    id: "char-blacksmith",
    name: "Blacksmith",
    category: "characters",
    description:
      "Village crafter 3D model holding a heavy iron hammer, featuring a layered leather apron mesh.",
    tris: 1250,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Separate hammer weapon prop & cloth setup ready",
  },
  {
    id: "char-lady-black",
    name: "Lady Black",
    category: "characters",
    description:
      "Stealthy agent model dressed in a sleek black folded kimono mesh, optimized for mobile game performance.",
    tris: 1050,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Detachable fan blade weapon attachments",
    tag: "LBLK",
  },
  {
    id: "char-lady-red",
    name: "Lady Red",
    category: "characters",
    description:
      "Court lady character wearing a decorative crimson kimono mesh, holding a stylized paper parasol.",
    tris: 1100,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Fully modeled paper parasol accessory mesh",
    tag: "LRED",
  },
  {
    id: "char-lord",
    name: "Lord",
    category: "characters",
    description:
      "Shogun commander mesh featuring thick layered helmet horns, family crest decal, and banner support.",
    tris: 1550,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Intricate helmet mesh & back-mounted war flag (Sashimono)",
  },
  {
    id: "char-shinobi",
    name: "Shinobi",
    category: "characters",
    description:
      "Agile scout character wrapped in dark fabric textures, equipped with dual low-poly ninjato swords.",
    tris: 1120,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Dual back-mounted ninjato weapon attachments",
  },
  {
    id: "char-merchant",
    name: "Merchant",
    category: "characters",
    description:
      "Town vendor 3D model carrying a modular wooden backpack loaded with coins and scrolls.",
    tris: 1300,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Highly detailed trade backpack prop mesh",
  },
  {
    id: "char-ninja",
    name: "Ninja",
    category: "characters",
    description:
      "Classic spy/assassin character model designed for projectile weapon animations (shurikens).",
    tris: 1080,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Includes 3 low-poly throwing weapon meshes",
  },
  {
    id: "char-monk",
    name: "Monk",
    category: "characters",
    description:
      "Serene priest model wearing round wooden beads and carrying a ringed monk staff (khakkhara).",
    tris: 980,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Ornate khakkhara priest staff prop",
  },
  {
    id: "char-lady-samurai",
    name: "Lady Samurai",
    category: "characters",
    description:
      "Elite warrior model clad in light red-lacquered armor plates, wielding a long naginata polearm.",
    tris: 1340,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Long reach naginata weapon mesh included",
    tag: "LSAM",
  },
  {
    id: "char-farmer",
    name: "Farmer",
    category: "characters",
    description:
      "Simple villager 3D model wearing a wide conical hat, carrying a wooden rake prop.",
    tris: 950,
    textures: "1x Atlas (2048x2048)",
    rigged: true,
    animations: CHARACTER_ANIMATIONS,
    keyFeature: "Removable conical sun hat & rake meshes",
  },

  // Pre-Built Buildings (5)
  {
    id: "build-1",
    name: "Goju Pagoda Tower",
    category: "buildings",
    description:
      "A grand, five-tiered traditional Japanese pagoda tower. A majestic, high-altitude landmark.",
    tris: 4890,
    textures: "1x Atlas (2048x2048)",
    rigged: false,
    keyFeature: "5-tiered stackable pagoda structure",
    tag: "PAGO",
  },
  {
    id: "build-2",
    name: "Minka Country Cottage",
    category: "buildings",
    description:
      "A traditional Japanese countryside home featuring a thick low-poly thatch roof and sliding paper shoji doors.",
    tris: 1780,
    textures: "1x Atlas (2048x2048)",
    rigged: false,
    keyFeature: "Detailed shoji doors & rustic thatch roof",
    tag: "MINK",
  },
  {
    id: "build-3",
    name: "Raised Shinto Pavilion",
    category: "buildings",
    description:
      "A raised wooden sanctuary featuring a wide veranda and a steep thatched roof, ideal for sacred village outskirts.",
    tris: 3100,
    textures: "1x Atlas (2048x2048)",
    rigged: false,
    keyFeature: "Elevated foundation pillars & steps",
    tag: "SHIN",
  },
  {
    id: "build-4",
    name: "Lakeside Tea House",
    category: "buildings",
    description:
      "A scenic, raised pavilion complete with protective wooden railings, paper screen walls, and a tiled roof.",
    tris: 2150,
    textures: "1x Atlas (2048x2048)",
    rigged: false,
    keyFeature: "Wrap-around balcony deck & railings",
    tag: "TEAH",
  },
  {
    id: "build-5",
    name: "Grand Dojo Hall",
    category: "buildings",
    description:
      "An impressive two-tiered assembly hall featuring double-layered roofs and wide sliding doors, serving as the town's training hub.",
    tris: 2450,
    textures: "1x Atlas (2048x2048)",
    rigged: false,
    keyFeature: "Double-layered roof & grand entry doors",
    tag: "DOJO",
  },

  // Building Blocks

  {
    id: "modular-building",
    name: "Modular Building Pack",
    category: "blocks",
    description:
      "All individual modular building parts gathered together in one model to easily create structures in Unity.",
    tris: 3200,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Includes pillars, walls, roofs, and beams",
  },
  {
    id: "modular-wall",
    name: "Modular Outer Wall",
    category: "blocks",
    description:
      "Standard structural outer wall module optimized for grid-based snapping layouts around your village.",
    tris: 450,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Perfect pivot offsets for defense line snapping",
  },
  {
    id: "modular-gate",
    name: "Modular Outer Wall Gate",
    category: "blocks",
    description:
      "Grand entrance gateway frame designed to fit seamlessly with modular outer wall pieces.",
    tris: 1250,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Doors isolated on separate pivots for open/close animation",
  },

  // Other Props (18)
  {
    id: "prop-bridge",
    name: "Arched Bridge",
    category: "props",
    description:
      "Traditional arched wooden bridge for spanning garden streams or dry gravel paths.",
    tris: 420,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Perfect alignment snap for water planes",
  },
  {
    id: "prop-bullseye",
    name: "Training Bullseye",
    category: "props",
    description:
      "Archery target board painted with red rings, mounted on a wooden frame.",
    tris: 320,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Detachable board node for hit effects",
  },
  {
    id: "prop-cupboard",
    name: "Storage Cupboard",
    category: "props",
    description:
      "Classic wooden storage cupboard with detailed cabinet panels and sliding doors.",
    tris: 640,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Functional sliding cabinet doors",
  },
  {
    id: "prop-fence",
    name: "Garden Fence",
    category: "props",
    description:
      "Short bamboo and wood fence section for enclosing gardens and defining paths.",
    tris: 130,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Seamless tiling and corner snapping support",
  },
  {
    id: "prop-frog",
    name: "Ornamental Frog Statue",
    category: "props",
    description:
      "Cute low-poly stone frog statue, a traditional garden decoration for good luck.",
    tris: 150,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Highly optimized low-poly stone mesh",
  },
  {
    id: "prop-grass",
    name: "Grass Clump",
    category: "props",
    description:
      "Stylized low-poly grass cluster to add organic detail to scene bases and paths.",
    tris: 90,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Includes vertex paint for wind-sway shader integration",
  },
  {
    id: "prop-groundlamp",
    name: "Paper Ground Lamp",
    category: "props",
    description:
      "Low-profile paper and wood floor lantern emitting a soft warm glow.",
    tris: 280,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Hollow light chamber ready for emissive setup",
  },
  {
    id: "prop-lantern",
    name: "Hanging Lantern",
    category: "props",
    description:
      "A decorative low-poly hanging paper lantern, perfect for ceilings or brackets.",
    tris: 320,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Paper material texture ready for emission shaders",
  },
  {
    id: "prop-mat",
    name: "Tatami Mat",
    category: "props",
    description:
      "Traditional woven straw tatami mat layout piece for indoor floor decoration.",
    tris: 60,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Seamless tiling layout snapping support",
  },
  {
    id: "prop-papertree",
    name: "Papercraft Shrub",
    category: "props",
    description:
      "Stylized paper-folded decorative bush asset for stylized outdoor settings.",
    tris: 320,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Vibrant low-poly folded leaf cards",
  },
  {
    id: "prop-pond",
    name: "Garden Pond",
    category: "props",
    description:
      "Small low-poly water pond featuring stone borders and water plane mesh.",
    tris: 780,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Separate stone borders and water plane layers",
  },
  {
    id: "prop-sandbox",
    name: "Zen Sand Box",
    category: "props",
    description:
      "Traditional miniature sandbox with raked sand pattern for peaceful garden setups.",
    tris: 420,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Highly detailed normal mapped sand ridges",
  },
  {
    id: "prop-stone-path",
    name: "Stepping Stone Path",
    category: "props",
    description:
      "Set of flat stepping stones to build natural looking garden walkways.",
    tris: 210,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Includes 4 modular stone layout elements",
  },
  {
    id: "prop-table",
    name: "Low Wooden Table",
    category: "props",
    description:
      "Traditional low-profile wood tea table for indoor dojo and cottage decoration.",
    tris: 160,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Perfect flat top collision bounds",
  },
  {
    id: "prop-teapot1",
    name: "Teapot Variant A",
    category: "props",
    description: "Stylized ceramic teapot for indoor tea ceremony scenes.",
    tris: 110,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Highly detailed lid and spout design",
  },
  {
    id: "prop-teapot2",
    name: "Teapot Variant B",
    category: "props",
    description:
      "Round earthenware kettle prop for hearth and kitchen settings.",
    tris: 90,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Rustic low-poly clay textures mapping",
  },
  {
    id: "prop-torigate",
    name: "Red Torii Gate",
    category: "props",
    description:
      "Traditional Japanese red shrine gateway arch for outlining paths.",
    tris: 650,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Accented stone base blocks & lintel styling",
  },
  {
    id: "prop-torilamp",
    name: "Stone Toro Lantern",
    category: "props",
    description:
      "Stylized traditional stone garden lantern, ideal for lighting pathways and shrine grounds.",
    tris: 480,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Pre-cut light chambers ready for point lights",
  },

  // Trees (7)
  {
    id: "tree-fir",
    name: "Fir Tree",
    category: "trees",
    description:
      "Classic evergreen fir tree model featuring layered stylized branch needles.",
    tris: 850,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Stylized low-poly leaf clusters",
  },
  {
    id: "tree-fir2",
    name: "Fir Tree 2",
    category: "trees",
    description:
      "Alternate variant of the evergreen fir tree with a dense needle cluster layout.",
    tris: 920,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Dense double needle cluster layout",
  },
  {
    id: "tree-oak",
    name: "Oak Tree",
    category: "trees",
    description:
      "Stately deciduous oak tree with broad shade-giving leafy canopies.",
    tris: 640,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Broad canopy shade model",
  },
  {
    id: "tree-oak2",
    name: "Oak Tree 2",
    category: "trees",
    description:
      "Large gnarly oak tree variant with detailed branch structures and a wide base.",
    tris: 780,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Thick gnarly trunk and branches",
  },
  {
    id: "tree-pine",
    name: "Pine Tree",
    category: "trees",
    description:
      "Tall pine tree with conical needle structures optimized for forest scenes.",
    tris: 1100,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Tall conical evergreen design",
  },
  {
    id: "tree-sakura",
    name: "Sakura Tree",
    category: "trees",
    description:
      "Stunning low-poly cherry blossom tree with puffy stylized pink flower clusters.",
    tris: 1850,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Puffy pink cherry blossom clusters",
  },
  {
    id: "tree-spruce",
    name: "Spruce Tree",
    category: "trees",
    description:
      "Layered needle branch spruce tree, perfect for high-altitude tabletop battlefields.",
    tris: 950,
    textures: "Shared Atlas",
    rigged: false,
    keyFeature: "Layered branch structure",
  },
];

export const getAssetImagePath = (assetId: string): string | null => {
  if (
    assetId.startsWith("char-") ||
    assetId.startsWith("build-") ||
    assetId.startsWith("prop-")
  ) {
    return `/images/${assetId}.png`;
  }
  if (
    assetId === "modular-building" ||
    assetId === "block-toji-door" ||
    assetId === "block-toji-wall" ||
    assetId === "block-roof-corner"
  ) {
    return `/images/modu-building.png`;
  }
  if (assetId.startsWith("modular-")) {
    return `/images/${assetId}.png`;
  }
  const treeImageMapping: Record<string, string> = {
    "tree-fir": "tree-fir1.png",
    "tree-fir2": "tree-fir2.png",
    "tree-oak": "tree-oak1.png",
    "tree-oak2": "tree-oak2.png",
    "tree-pine": "tree-pine1.png",
    "tree-sakura": "tree-sakura.png",
    "tree-spruce": "tree-pine2.png",
  };
  if (treeImageMapping[assetId]) {
    return `/images/${treeImageMapping[assetId]}`;
  }
  return null;
};

export const getAssetModelPath = (assetId: string): string => {
  if (
    assetId === "block-toji-door" ||
    assetId === "block-toji-wall" ||
    assetId === "block-roof-corner"
  ) {
    return `/models/modular-building.glb`;
  }
  return `/models/${assetId}.glb`;
};
