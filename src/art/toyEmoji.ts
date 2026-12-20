/**
 * 🎨 퀴즈 그림 통일: 이 이모지들은 Fluent 그림 대신 그림책 그림(art/toy)으로 보여요
 * - 빌드할 때 scripts/toyEmoji.ts 가 public/emoji/<코드>.svg 를 그림책 그림으로 바꿔요
 * - 버튼·표시용 기호(⭐ ❤️ 🔑 🎨 ✏️ 🎈 등)는 그대로 둬요
 */
export const TOY_EMOJI: Record<string, string> = {
  "🐻": "bear", "🐰": "bunny", "🐇": "bunny", "🐱": "cat", "🐶": "dog", "🐥": "chick", "🐤": "chick", "🦆": "duck", "🐷": "pig", "🐸": "frog",
  "🦉": "owl", "🐧": "penguin", "🐘": "elephant", "🦁": "lion", "🦊": "fox", "🐭": "mouse", "🐑": "sheep", "🐟": "fish", "🐠": "fish", "🐳": "whale",
  "🐋": "whale", "🐙": "octopus", "🦀": "crab", "🐢": "turtle", "🐝": "bee", "🐞": "ladybug", "🦋": "butterfly", "🐌": "snail",
  "🐮": "cow", "🐄": "cow", "🐴": "horse", "🦒": "giraffe", "🐼": "panda", "🐵": "monkey", "🐿️": "squirrel", "🐔": "hen", "🐦": "bird", "🐜": "ant", "🐍": "snake", "🦖": "dino",
  "🍎": "apple", "🍓": "strawberry", "🧁": "cupcake", "🍦": "icecream", "🍉": "watermelon", "🥕": "carrot", "🍭": "candy", "🎂": "cake",
  "🍌": "banana", "🍇": "grapes", "🍊": "orange", "🍒": "cherry", "🍑": "peach", "🍋": "lemon", "🌽": "corn", "🥚": "egg", "🍞": "bread", "🍪": "cookie",
  "🥛": "milk", "🍩": "donut", "🍕": "pizza", "🧀": "cheese", "🍚": "rice", "🥦": "broccoli", "🍅": "tomato",
  "🌙": "moon", "☀️": "sun", "☁️": "cloud", "🌸": "flower", "🌼": "flower", "🌷": "tulip", "🍄": "mushroom", "🌳": "tree", "⛄": "snowman", "☃️": "snowman",
  "🌈": "rainbow", "❄️": "snowflake", "💧": "drop", "🌱": "sprout", "🍁": "leaf", "🌰": "chestnut", "🌻": "sunflower", "🌧️": "raincloud", "🔥": "fire", "🌊": "wave",
  "🚗": "car", "🚌": "bus", "⛵": "boat", "🚀": "rocket", "🚂": "train", "🚲": "bike", "✈️": "plane", "🚒": "firetruck", "🚓": "police",
  "🏠": "house", "🏡": "house", "🏰": "castle", "☂️": "umbrella", "☔": "umbrella", "🎁": "gift", "🪁": "kite", "👑": "crown", "🔔": "bell", "🧦": "sock",
  "🧸": "teddy", "🖍️": "crayon", "📚": "books", "🎒": "backpack", "✂️": "scissors", "🧤": "mitten", "🧣": "scarf", "👟": "shoe", "👕": "shirt", "🥁": "drum"
};
const keyOf = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16)).filter((h) => h !== "fe0f").join("-");
/** 그림책 그림으로 바뀐 이모지 코드 */
export const TOY_EMOJI_KEYS = new Set(Object.keys(TOY_EMOJI).map(keyOf));
