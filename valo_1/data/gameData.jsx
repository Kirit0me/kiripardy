export const GAME_DATA = {
  // Valorant Dark & Radiant Red Theme
  theme: {
    title: "VALORANT JEOPARDY",
    accentColor: "#ff4655", // Official Valorant Radiant Red
    boardBg: "rgba(15, 23, 30, 0.95)", // Deep tactical dark navy/slate
    bgImage: "/bg.png",
    fontFamily: "var(--font-anime)",
  },

  pointTiers: [100, 200, 300, 400, 500, 1000],

  initialPlayers: [
    { id: 1, name: "loser cunt", score: 0 },
    { id: 2, name: "waste", score: 0 },
    { id: 3, name: "bronze hardstucks", score: 0 },
  ],

  categories: [
    {
      id: "cropped",
      name: "HE IS THERE!!!",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-100.jpg",
          answerText: "Ascent - Mid Pizza (Italy)",
          answerImage: "/images/cropped-100.jpg",
        },
        200: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-200.jpg",
          answerText: "Summit - Mid Fountain / Top (China)",
          answerImage: "/images/cropped-200.jpg",
        },
        300: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-300.jpg",
          answerText: "Split - B Lobby (Japan)",
          answerImage: "/images/cropped-300.jpg",
        },
        400: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-400.jpg",
          answerText: "Bind - B Long / Fountain (Morocco)",
          answerImage: "/images/cropped-400.jpg",
        },
        500: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-500.jpg",
          answerText: "Range - The Underground Part (Italy)",
          answerImage: "/images/cropped-500.jpg",
        },
        1000: {
          questionText: "Identify the map location (Bonus: Exact Callout & Country):",
          questionImage: "/images/map-1000.jpg",
          answerText: "Corrode - A Crane (France)",
          answerImage: "/images/cropped-1000.jpg",
        },
      },
    },
    {
      id: "babam-babam",
      name: "babam babam",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Identify the skin + weapon from the inspect/finisher sound:",
          audio: "/audio/skin-100.mp3",
          answerText: "Prime Vandal",
        },
        200: {
          questionText: "Identify the skin + weapon from the inspect/finisher sound:",
          audio: "/audio/skin-200.mp3",
          answerText: "Reaver Operator",
        },
        300: {
          questionText: "Identify the skin + weapon from the inspect/finisher sound:",
          audio: "/audio/skin-300.mp3",
          answerText: "Glitchpop Phantom",
        },
        400: {
          questionText: "Identify the skin + weapon from the inspect/finisher sound:",
          audio: "/audio/skin-400.mp3",
          answerText: "Araxys Shorty",
        },
        500: {
          questionText: "Identify the skin + weapon from the inspect/finisher sound:",
          audio: "/audio/skin-500.mp3",
          answerText: "Phaseguard Ghost",
        },
        1000: {
          questionText: "Identify the skin sound from the inspect/finisher sound:",
          audio: "/audio/skin-1000.mp3",
          answerText: "Champions 2021",
        },
      },
    },
    {
      id: "1v1",
      name: "1v1 challenges",
      clues: {
        100: {
          questionText: "Custom Deathmatch challenge",
          answerText: "First to get 5 kills with sheriff",
        },
        200: {
          questionText: "Custom Deathmatch challenge",
          answerText: "First player to get a knife kill",
        },
        300: {
          questionText: "Range Challenge",
          answerText: "Max score on Medium Bots (Full shield) with a Marshall",
        },
        400: {
          questionText: "Custom Range Challenge",
          answerText: "Ascent : First Raze to touch Ascent A Generator wins!",
        },
        500: {
          questionText: "1v1 me",
          answerText: "5 rounds against me in skirmish",
        },
        1000: {
          questionText: "Its the battle royale. Lowest points has an advantage",
          answerText: "Skirmish any%age",
        },
      },
    },
    {
      id: "radiant-trivia",
      name: "radiant level knowledge",
      multiplier: 1,
      clues: {
        100: {
          questionText: "How much damage does a single Sova Shock Dart do on a direct hit?",
          answerText: "75 Damage",
        },
        200: {
          questionText: "Name the player:",
          questionVideo: "/videos/clutch-200.mp4",
          answerText: "TenZ",
        },
        300: {
          questionText: "Who founded the VALORANT Protocol?",
          answerText: "Brimstone with Viper",
        },
        400: {
          questionText: "When did Cypher Camera gun bug resurface again?",
          answerText: "Patch 12.10, May 2026",
        },
        500: {
          questionText: "What was the code name of the map Sunset in initial playtesting?",
          answerText: "Juliett",
        },
        1000: {
          questionText: "Name the player:",
          questionVideo: "/videos/lockin.mp4",
          answerText: "Its Lox!",
        },
      },
    },
    {
      id: "feet",
      name: "feet-finder",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/kayo_feet.jpg",
          answerText: "Kay/o",
          answerImage: "/images/kayo.webp",
        },
        200: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/iso.webp",
          answerText: "Iso",
          answerImage: "/images/iso_ans.webp",
        },
        300: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/jett-feet.jpg",
          answerText: "Jett",
          answerImage: "/images/jett-ans.webp",
        },
        400: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/feet-400.jpg",
          answerText: "Astra",
          answerImage: "/images/astra.png",
        },
        500: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/feet-500.jpg",
          answerText: "Tejo",
          answerImage: "/images/tejo.webp",
        },
        1000: {
          questionText: "Whose shoes / feet are these?",
          questionImage: "/images/feet-1000.jpg",
          answerText: "Gekko",
          answerImage: "/images/feet-1000-ans.webp",
        },
      },
    },
    {
      id: "pandora-box",
      name: "pandora box",
      multiplier: 1,
      clues: {
        100: {
          questionText: "Identify from the image:",
          questionImage: "/images/clove.jpeg",
          answerText: "Clove",
        },
        200: {
          questionText: "Identify from the image:",
          questionImage: "/images/jett.jpeg",
          answerText: "Jett",
        },
        300: {
          questionText: "Identify from the image:",
          questionImage: "/images/reyna.jpeg",
          answerText: "Reyna",
        },
        400: {
          questionText: "Identify from the image:",
          questionImage: "/images/fade.jpeg",
          answerText: "Fade",
        },
        500: {
          questionText: "Identify from the image:",
          questionImage: "/images/fracture.jpeg",
          answerText: "Fracture",
        },
        1000: {
          questionText: "Identify from the image:",
          questionImage: "/images/paint_shells.jpeg",
          answerText: "Paint Shells",
        },
      },
    },
    {
      id: "lore-paragraphs",
      name: "you want to play? let's play!",
      multiplier: 1,
      clues: {
        100: {
          questionText:
            "Huh? Who are you all? The cleanup crew?",
          answerText: "Jett",
        },
        200: {
          questionText:
            "Welcome to my world!",
          answerText: "Viper",
        },
        400: {
          questionText:
            "Please Brimstone, I am your key to the other side, you should at least pretend to like me.",
          answerText: "Chamber",
        },
        300: {
          questionText:
            "Do you see under my hood, Cypher? Does it scare you?",
          answerText: "Omen",
        },
        500: {
          questionText:
            "Instinct only goes so far, skill covers the rest.",
          answerText: "Iso",
        },    
      },
    },
  ],

  // Final Jeopardy Pictionary Round
  finalJeopardy: {
    title: "FINAL JEOPARDY",
    prompt:
      "VALORANT PICTIONARY!",
    customRules: "Wager your points now before the drawing prompt is assigned in DM.",
    dmFormatExample: "",
  },
};