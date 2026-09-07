export const GAME_DATA = {
  // Deep Rock Galactic Industrial Theme
  theme: {
    title: "ROCK AND STONE JEOPARDY",
    accentColor: "#f59e0b", // DRG Warning Amber / Gold
    boardBg: "rgba(18, 14, 10, 0.95)", // Deep space rig dark metallic
    bgImage: "/drg-bg.jpg", // Place your DRG cave/rig background in /public
    fontFamily: "var(--font-anime)",
  },

  pointTiers: [100, 200, 300, 400, 500, 700],

  initialPlayers: [
    { id: 1, name: "Lox", score: 0 },
    { id: 2, name: "Nicolai", score: 0 },
    { id: 3, name: "Gamingboyha", score: 0 },
    { id: 5, name: "Mortal", score: 0 },
  ],

  categories: [
    {
      id: "mining",
      name: "mining",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Identify the mineral from the sound:",
          audio: "/audio/mineral-100.mp3",
          answerText: "Ebonut",
          answerVideo: "/videos/mineral-100.mp4",
        },
        200: {
          questionText: "Identify the mineral from the sound:",
          audio: "/audio/mineral-200.mp3",
          answerText: "Lootbug",
          answerVideo: "/videos/mineral-200.mp4",
        },
        300: {
          questionText: "Identify the mineral from the sound:",
          audio: "/audio/mineral-300.mp3",
          answerText: "Nitra",
          answerVideo: "/videos/mineral-300.mp4",
        },
        400: {
          questionText: "Identify the mineral from the sound:",
          audio: "/audio/mineral-400.mp3",
          answerText: "Gunk Seed",
          answerVideo: "/videos/mineral-400.mp4",
        },
        500: {
          questionText: "Identify the mineral from the sound:",
          audio: "/audio/mineral-500.mp3",
          answerText: "Aquarq",
          answerVideo: "/videos/mineral-500.mp4",
        },
      },
    },
    {
    id: "stoning",
      name: "stoning",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Which buff brew grants extra maximum health for the next mission?",
          answerText: "Red Rock Blaster",
        },
        200: {
          questionText: "Which lethal beverage instantly downs any dwarf on the spot from 100% alcohol toxicity?",
          answerText: "Blackout Stout",
        },
        500: {
          questionText: "Which beer causes you to combust into flames and launch unpredictably like a rocket?",
          answerText: "Flintlocke's Delight",
        },
        400: {
          questionText: "Which drink causes dwarves to speak pure intellectual wisdom and explain the universe before cutting off?",
          answerText: "Smart Stout",
        },
        300: {
          questionText: "Which drink teleports you outside the Space Rig hull into deep outer space?",
          answerText: "Wormhole Special",
        },
      },
    },
    {
      id: "clair-obscur",
      name: "clair obscur",
      multiplier: 1,
      clues: {
        100: {
          questionText: "What is the secret name of the fifth, missing dwarf referenced in dialogues?",
          answerText: "Karl",
        },
        200: {
          questionText: "What is the base health and base shield of a dwarf in DRG?",
          answerText: "110 HP and 25 Shield",
        },
        400: {
          questionText: "Identify the exact name with code of thie obscure error cube",
          questionImage: "/images/obscure-300.jpg", // Optional image example
          answerText: "ERR://23¤Y%/",
        },
        300: {
          questionText: "What is the studio which produced DRG and the name of the parent company which published the game?",
          answerText: "Ghost Ship Games / Coffee Stain Publishing",
        },
        500: {
          questionText: "Name the voice actor who voices Mission Control:",
          answerText: "Robert Friis",
        },
        700: {
          questionText: "Name atleast 7 songs from the Jukebox in the Abyss Bar: (For each song you get 100 points)",
          answerImage: "/images/jukebox_music.jpg",
        },
      },
    },
    {
      id: "smart-dwarves",
      name: "smart dwarves",
      multiplier: 1,
      clues: {
        100: {
          questionText: "How much Nitra is required to call down a single Resupply Pod?",
          answerText: "80 Nitra",
        },
        200: {
          questionText: "Finish the Sentence : If you don't Rock and Stone, ?????",
          answerText: "You ain't coming home",
        },
        300: {
          questionText: "Which creature has the least and the most health in the game, respectively?",
          answerText: "Maggot (1HP) and Crassus Detonator (6000HP)",
        },
        400: {
          questionText: "Who is the top player in Jetty Booty's Leaderboard for most points?",
          answerText: "Phil",
        },
        500: {
          questionText: "What is the name of the achievement for collecting 20 gold chunks on steam?",
          answerText: "Prospector",
        },
        700: {
          questionText: "What is the unique voice line played when you pet a breather?",
          answerText: "Wee-oo, wee-oo, wee-oo, the cute police just got alerted!",
        },
      },
    },
    {
      id: "way-too-cropped",
      name: "way too cropped",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Name the biome from this cropped environment visual:",
          questionImage: "/images/crop-100.jpg",
          answerText: "Fungus Bogs",
          answerImage: "/images/crop-100-ans.jpg",
        },
        200: {
          questionText: "Name the biome from this cropped texture:",
          questionImage: "/images/crop-200.jpg",
          answerText: "Magma Core",
          answerImage: "/images/crop-200-ans.jpg",
        },
        300: {
          questionText: "Name the biome from this cropped flora:",
          questionImage: "/images/crop-300.jpg",
          answerText: "Dense Biozone",
          answerImage: "/images/crop-300-ans.jpg",
        },
        400: {
          questionText: "Name the biome from this cropped crystal:",
          questionImage: "/images/crop-400.jpg",
          answerText: "Radioactive Exclusion Zone",
          answerImage: "/images/crop-400-ans.jpg",
        },
        500: {
          questionText: "Name the biome from this zoomed-in terrain:",
          questionImage: "/images/crop-500.jpg",
          answerText: "Memorial Hall in Space Rig",
          answerImage: "/images/crop-500-ans.jpg",
        },
      },
    },
    {
      id: "rocking",
      name: "rocking",
      multiplier: 1,
      clues: {
        100: {
          questionText: "whats this?",
          questionImage: "/images/rock-100.jpg",
          answerText: "Fatboy",
        },
        200: {
          questionText: "",
          questionImages: ["/images/rock-200a.jpg", "/images/rock-200b.jpg"],
          answerText: "Space rig",
        },
        300: {
          questionText: "",
          questionImage: "/images/rock-300.jpeg",
          answerText: "Boolo Caps",
        },
        400: {
          questionText: "what this?",
          questionImage: "/images/rock-400.jpeg",
          answerText: "Breach Cutter",
        },
        500: {
          questionText: "whats this?",
          questionImage: "/images/rock-500.jpeg",
          answerText: "Field Medic",
        },
        700: {
          questionText: "Whats this",
          questionImage: "/images/rock-500.jpg",
          answerText: "Naedocyte Roe",
          answerImage: "/images/rock-500-ans.jpeg",
        },
      },
    },
  ],


  // Live Mission Speedrun Final Round
  finalJeopardy: {
    title: "FINAL JEOPARDY",
    prompt: "Drop into the assigned Hazard mission right now! The first dwarf to extract via the Drop Pod with successful completion wins!",
    customRules: "Wager your points now. Must provide screenshot or stream of mission victory screen.",
    dmFormatExample: "Miner Name - Mission Time: [04:12] - Victory Screen Attached",
  },
};