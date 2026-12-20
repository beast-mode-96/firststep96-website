"use strict";
const $ = (id) => document.getElementById(id);

// Pictures are inline SVG code only. No photo, PNG or JPG assets and no
// emoji-as-picture. The pack is cached once by sw.js for offline play.
const data = {
    animals: [["Cat", "cat", "Meow"], ["Dog", "dog", "Woof"], ["Lion", "lion", "Roar"], ["Elephant", "elephant", "Trumpet"]],
    fruits: [["Apple", "apple"], ["Banana", "banana"], ["Mango", "mango"], ["Orange", "orange"]],
    vegetables: [["Carrot", "carrot"], ["Potato", "potato"], ["Tomato", "tomato"], ["Pea", "pea"]],
    food: [["Milk", "milk"], ["Water", "water"], ["Bread", "bread"], ["Egg", "egg"]],
    colours: [["Red", "red"], ["Blue", "blue"], ["Green", "green"], ["Yellow", "yellow"]],
    shapes: [["Circle", "circle"], ["Square", "square"], ["Triangle", "triangle"], ["Star", "star"]],
    body: [["Eye", "eye"], ["Ear", "ear"], ["Nose", "nose"], ["Hand", "hand"]],
    family: [["Mother", "mother"], ["Father", "father"], ["Sister", "sister"], ["Brother", "brother"]],
    home: [["Chair", "chair"], ["Table", "table"], ["Door", "door"], ["Bed", "bed"]],
    clothes: [["Shirt", "shirt"], ["Shoes", "shoes"], ["Cap", "cap"], ["Dress", "dress"]],
    transport: [["Car", "car"], ["Bus", "bus"], ["Train", "train"], ["Bicycle", "bicycle"]],
    weather: [["Sun", "sun"], ["Rain", "rain"], ["Cloud", "cloud"], ["Snow", "snow"]],
    dayNight: [["Day", "day"], ["Night", "night"], ["Morning", "morning"], ["Evening", "evening"]],
    feelings: [["Happy", "happy"], ["Sad", "sad"], ["Angry", "angry"], ["Sleepy", "sleepy"]],
    habits: [["Salaam", "salaam"], ["Thank you", "thanks"], ["Please", "please"], ["Sorry", "sorry"],
      ["Wash hands", "wash"], ["Brush teeth", "brush"], ["Eat well", "eat"], ["Sleep well", "sleep"]],
    safety: [["Road safety", "road"], ["Hot, stay away", "hot"], ["Tell parents", "parents"], ["School routine", "school"]],
    opposites: [["Big", "big"], ["Small", "small"], ["More", "more"], ["Less", "less"],
      ["Up", "up"], ["Down", "down"], ["Inside", "inside"], ["Outside", "outside"]],
    counting: Array.from({ length: 20 }, (_, i) => [String(i + 1), String(i + 1)]),
    abc: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => [letter + " for " + ({A:"Apple",B:"Ball",C:"Cat",D:"Dog"}[letter] || letter), letter]),
    urdu: [["Alif", "ا"], ["Bay", "ب"], ["Pay", "پ"], ["Tay", "ت"], ["Jeem", "ج"], ["Seen", "س"]],
    arabic: [["Alif", "ا"], ["Ba", "ب"], ["Ta", "ت"], ["Seen", "س"], ["Meem", "م"], ["Noon", "ن"]]
  };
const langs = { en: "en-US", ur: "ur-PK", ar: "ar-SA" };

function svgWrap(inner, label) {
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${label}" focusable="false">${inner}</svg>`;
}
function face(body, ear, nose) {
  return `<circle cx="28" cy="26" r="13" fill="${ear}"/><circle cx="72" cy="26" r="13" fill="${ear}"/>` +
    `<circle cx="50" cy="55" r="34" fill="${body}"/>` +
    `<circle cx="38" cy="50" r="4" fill="#111827"/><circle cx="62" cy="50" r="4" fill="#111827"/>` +
    `<ellipse cx="50" cy="64" rx="7" ry="5" fill="${nose}"/>` +
    `<path d="M38 76 Q50 84 62 76" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>`;
}
function fruit(body, leaf) {
  return `<path d="M50 24 Q54 12 66 10 Q64 22 52 26Z" fill="${leaf}"/>` +
    `<path d="M50 26 Q50 16 56 12" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="50" cy="60" r="32" fill="${body}"/>` +
    `<ellipse cx="38" cy="48" rx="8" ry="12" fill="#ffffff" opacity="0.35"/>`;
}
function letterTile(text, fill) {
  return `<rect x="14" y="14" width="72" height="72" rx="18" fill="${fill}"/>` +
    `<text x="50" y="68" text-anchor="middle" font-size="46" font-weight="700" fill="#ffffff" font-family="system-ui,sans-serif">${text}</text>`;
}
function svgPicture(category, name, pic) {
  if (category === "animals") {
    const styles = {
      cat: ["#fbbf24", "#f59e0b", "#ef4444"],
      dog: ["#d6a05a", "#92400e", "#111827"],
      lion: ["#f59e0b", "#b45309", "#7c2d12"],
      elephant: ["#9ca3af", "#6b7280", "#374151"]
    };
    const s = styles[pic] || styles.cat;
    let extra = "";
    if (pic === "elephant") extra = `<path d="M50 62 Q48 82 58 88" fill="none" stroke="#6b7280" stroke-width="9" stroke-linecap="round"/>`;
    if (pic === "lion") extra = `<circle cx="50" cy="55" r="43" fill="none" stroke="#b45309" stroke-width="10" stroke-dasharray="8 6"/>`;
    return svgWrap(extra + face(s[0], s[1], s[2]), name);
  }
  if (category === "fruits") {
    if (pic === "banana") {
      return svgWrap(`<path d="M24 24 Q30 76 82 82 Q44 92 24 44 Q18 30 24 24Z" fill="#facc15"/>` +
        `<path d="M28 34 Q38 68 72 76" fill="none" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>`, name);
    }
    const bodies = { apple: "#ef4444", mango: "#f59e0b", orange: "#f97316" };
    return svgWrap(fruit(bodies[pic] || "#ef4444", "#22c55e"), name);
  }
  if (category === "colours") {
    const fills = { red: "#ef4444", blue: "#2563eb", green: "#22c55e", yellow: "#facc15" };
    return svgWrap(`<circle cx="50" cy="50" r="36" fill="${fills[pic]}" stroke="#111827" stroke-width="3"/>`, name);
  }
  if (category === "counting") {
    const n = Number(pic);
    let dots = "";
    for (let i = 0; i < Math.min(n, 5); i++) {
      dots += `<circle cx="${22 + i * 14}" cy="82" r="5" fill="#0b4f9c"/>`;
    }
    return svgWrap(letterTile(pic, "#0b4f9c") + dots, name);
  }
  if (category === "shapes") {
    const shapes = {
      circle: `<circle cx="50" cy="50" r="34" fill="#f97316"/>`,
      square: `<rect x="20" y="20" width="60" height="60" rx="8" fill="#2563eb"/>`,
      triangle: `<path d="M50 16 L86 82 L14 82Z" fill="#22c55e"/>`,
      star: `<path d="M50 12 L61 39 L90 40 L67 58 L75 87 L50 70 L25 87 L33 58 L10 40 L39 39Z" fill="#facc15"/>`
    };
    return svgWrap(shapes[pic] || shapes.circle, name);
  }
  if (category === "urdu" || category === "arabic") return svgWrap(letterTile(pic, "#15803d"), name);
  const palette = { vegetables:"#16a34a", food:"#d97706", body:"#db2777", family:"#7c3aed",
    home:"#0f766e", clothes:"#2563eb", transport:"#dc2626", weather:"#0284c7",
    dayNight:"#334155", feelings:"#f59e0b", habits:"#15803d", safety:"#b91c1c", opposites:"#6d28d9" };
  return svgWrap(letterTile(name[0], palette[category] || "#7c3aed"), name);
}

const praiseWords = ["Well done!", "Great job!", "Super!", "Wonderful!", "You did it!"];
let praiseIndex = 0;
function celebrate(tile) {
  tile.classList.remove("bounce");
  void tile.offsetWidth; // restart the gentle bounce animation
  tile.classList.add("bounce");
  const word = praiseWords[praiseIndex++ % praiseWords.length];
  $("praise").innerHTML =
    '<span class="star" aria-hidden="true">★</span> ' + word +
    ' <span class="star" aria-hidden="true">★</span>';
}

function speak(name) {
  $("spoken").textContent = name;
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(name);
  utterance.lang = langs[$("language").value];
  utterance.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function show(category) {
  const box = $("cards");
  box.innerHTML = "";
  data[category].forEach(([name, pic, sound], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile tile-c" + (index % 6);
    button.setAttribute("aria-label", name);
    // Native button + click: works with mouse click, touch tap and keyboard.
    button.innerHTML = svgPicture(category, name, pic);
    button.append(document.createTextNode(name));
    button.addEventListener("click", () => {
      celebrate(button);
      speak(sound ? name + ". " + sound : name);
    });
    box.appendChild(button);
  });
}

Object.keys(data).forEach((category) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = (category[0].toUpperCase() + category.slice(1)).replace(/([a-z])([A-Z])/g, "$1 $2");
  button.addEventListener("click", () => {
    document.querySelectorAll("#categories button").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    show(category);
  });
  $("categories").appendChild(button);
});

$("unlockBtn").addEventListener("click", () => {
  const answer = prompt("Parent lock: what is 3 + 4?");
  if (answer === "7") {
    $("parentPanel").hidden = false;
    $("spoken").textContent = "Parent area unlocked.";
  } else {
    $("spoken").textContent = "Still locked.";
  }
});
$("lockBtn").addEventListener("click", () => { $("parentPanel").hidden = true; });

const ageModes = {
  "1-2": "Age 1-2: tap a big picture and hear its name and sound.",
  "2-3": "Age 2-3: recognize objects, colours and shapes.",
  "3-4": "Age 3-4: matching, counting and letters.",
  "4-5": "Age 4-5: tracing, phonics, small words and simple questions."
};
$("ageMode").addEventListener("change", () => { $("spoken").textContent = ageModes[$("ageMode").value]; });
show("animals");

// Offline pack: cache once after first load, then play repeatedly offline.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // Offline cache is optional in the prototype; the page still works online.
    });
  });
}
