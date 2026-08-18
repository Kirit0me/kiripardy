export const GAME_DATA = {
  // Theme & Appearance Configuration
  theme: {
    title: "Anime Jeopardy",
    accentColor: "#ff1a40",
boardBg: "rgba(20, 5, 10, 0.95)",
    bgImage: "/bg.jpg",
    fontFamily: "var(--font-anime)",
  },

  // Point tiers determine board rows dynamically
  pointTiers: [100, 200, 300, 400, 500],

  // 3-Player defaults
  initialPlayers: [
    { id: 1, name: "Player 1", score: 0 },
    { id: 2, name: "Player 2", score: 0 },
    { id: 3, name: "Player 3", score: 0 },
  ],
  categories: [
    {
      id: "maid-costume",
      name: "maid costume",
      clues: {
        100: {
          questionText: "Identify the maid:",
          questionImage: "/images/maid-100.jpg",
          answerText: "Rem , Re: Zero",
          answerImage: "/images/maid-100-ans.jpg",
        },
        200: {
          questionText: "Identify the maid:",
          questionImage: "/images/maid-200.jpg",
          answerText: "Hitori Gotou, Bocchi The Rock",
          answerImage: "/images/maid-200-ans.jpg",
        },
        300: {
          questionText: "Identify the maid:",
          questionImage: "/images/maid-300.jpg",
          answerText: "Ayuzawa Misaki, Maid Sama!",
          answerImage: "/images/maid-300-ans.jpg",
        },
        400: {
          questionText: "Identify the maid:",
          questionImage: "/images/maid-400.jpg",
          answerText: "Yui Hirasawa, K-On!",
          answerImage: "/images/maid-400-ans.jpg",
        },
        500: {
          questionText: "Identify the maid:",
          questionImage: "/images/maid-500.jpg",
          answerText: "Nagomi Wahira, Akiba Maid War",
          answerImage: "/images/maid-500-ans.jpg",
        },
      },
    },
    {
      id: "laugh-mp3",
      name: "laugh.mp3",
      clues: {
        100: {
          questionText: "Name the character laughing:",
          audio: "/audio/laugh-100.mp3",
          answerText: "Light Yagami, Death Note",
        },
        200: {
          questionText: "Name the character laughing:",
          audio: "/audio/laugh-200.mp3",
          answerText: "Aqua, Konosuba",
        },
        300: { questionText: "", audio: "/audio/laugh-300.mp3", answerText: "Osamu Dazai, BSD" },
        400: { questionText: "", audio: "/audio/laugh-400.mp3", answerText: "Kaguya, Love is War" },
        500: { questionText: "", audio: "/audio/laugh-500.mp3", answerText: "Tokuchi Toua, One Outs" },
      },
    },
    {
      id: "very-best",
      name: "Answering me is my real test and the double points is my cause.",
      multiplier: 2,
      clues: {
        100: {
          questionText: "Which is the #67 Pokedex Pokemon?",
          answerText: "Machoke",
        },
        500: {
          questionText: "What are the full names of all the supercars Rimuru used to name his Demons?",
          answerText: "Lambhorghini Diablo, Ferrari Testarossa, Porsche Carrera, Ultima GTR, Hennessey Venom, Mercedes-Benz SLR McLaren(Moss), Cardillac Cien, Koenigsegg Agera, Lotus Espirit, Pagani Zonda",
        },
        200: {
          questionText: "How many animes on Anilist have the word 'Black' in their title? (Get within 2)",
          answerText: "51",
        },
        400: {
          questionText: "Name atleast 3 characters voice acted by the same voice actor who is the protagonist in Metaphor: Re Fantazio",
          answerText: "Tanjirou, Qifrey, Ken Kaneki many more, VA's name is also fine, Natsuki Hanae",
        },
        300: {
          questionText: "What did Usagi secretly study for in Chiikawa?",
          answerText: "Level 3 Weeding License",
        },
      },
    },
    {
      id: "comics",
      name: "comics",
      clues: {
        100: {
          questionText: "Name this comic panel:",
          questionImage: "/images/comic-100.jpg",
          answerText: "Jujutsu Kaisen, Chapter 116",
          
        },
        200: {
          questionText: "Name this comic panel:",
          questionImage: "/images/comic-200.jpg",
          answerText: "Oyasumi Punpun, Chapter 1",
          
        },
        300: {
          questionText: "Name this comic panel:",
          questionImage: "/images/comic-300.jpg",
          answerText: "Berserk, Chapter 84",
          
        },
        400: {
          questionText: "Name this comic panel:",
          questionImage: "/images/comic-400.jpg",
          answerText: "Land of The Lustrous, Chapter 30",
          
        },
        500: {
          questionText: "Name this comic panel:",
          questionImage: "/images/comic-500.jpg",
          answerText: "Tomie, Chapter 8",
          
        },
      },
    },
    {
      id: "oboetenai-koto-mo",
      name: "Oboetenai koto mo",
      clues: {
        100: {
          questionText: "Whose Silhouette is this?",
          questionImage: "/images/oboe-100.jpg",
          answerText: "Katsuki Bakugo, My Hero Academia",
          answerImage: "/images/oboe-100-ans.jpg",
        },
        200: {
          questionText: "Whose Silhouette is this?",
          questionImage: "/images/oboe-200.jpg",
          answerText: "Jotaro Kujo, JoJo's Bizarre Adventure",
          answerImage: "/images/oboe-200-ans.jpg",
        },
        300: {
          questionText: "Whose Silhouette is this?",
          questionImage: "/images/oboe-300.jpg",
          answerText: "Koro sensei, Assassination Classroom",
          answerImage: "/images/oboe-300-ans.jpg",
        },
        400: {
          questionText: "Whose Silhouette is this?",
          questionImage: "/images/oboe-400.jpg",
          answerText: "Esdeath, Akame ga Kill!",
          answerImage: "/images/oboe-400-ans.jpg",
        },
        500: {
          questionText: "Whose Silhouette is this?",
          questionImage: "/images/oboe-500.jpg",
          answerText: "Iseri Nina, Girls Band Cry",
          answerImage: "/images/oboe-500-ans.jpg",
        },
      },
    },
    {
      id: "sgsa",
      name: "sgsa",
      clues: {
        200: {
          questionText: "",
          audio: "/audio/sgsa-200.mp3",
          answerText: "Steins Gate, Fatima, Ito Kanoko",
        },
        100: { questionText: "", audio: "/audio/sgsa-100.mp3", answerText: "Black Clover, Black Rover, VK Blanka" },
        300: { questionText: "", audio: "/audio/sgsa-300.mp3", answerText: "ORB, Kaiju, sakanaction" },
        400: { questionText: "", audio: "/audio/sgsa-400.mp3", answerText: "Fairy Gone, Knock on the Core, (K)now_NAME" },
        500: { questionText: "", audio: "/audio/sgsa-500.mp3", answerText: "Hanasaku Iroha, nano.RIPE, Hana no Iro" },
      },
    },
  ],
  finalJeopardy: {
    title: "Final Jeopardy",
    prompt: "Name every Bankai, or the one who names the most will win!",
    dmFormatExample: "Ichigo Kurosaki - Tensa Zangetsu",
  },
};
