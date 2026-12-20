"use strict";
const $ = (id) => document.getElementById(id);

// Pictures are inline SVG code only. No photo, PNG or JPG assets and no
// emoji-as-picture. The pack is cached once by sw.js for offline play.
const data = {
  animals: [["Cat", "cat"], ["Dog", "dog"], ["Lion", "lion"], ["Elephant", "elephant"]],
  fruits: [["Apple", "apple"], ["Banana", "banana"], ["Mango", "mango"], ["Orange", "orange"]],
  colours: [["Red", "red"], ["Blue", "blue"], ["Green", "green"], ["Yellow", "yellow"]],
  counting: [["One", "1"], ["Two", "2"], ["Three", "3"], ["Four", "4"], ["Five", "5"]],
  abc: [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"]],
  urdu: [["Alif", "ا"], ["Bay", "ب"], ["Pay", "پ"], ["Tay", "ت"]]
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
    for (let i = 0; i < n; i++) {
      dots += `<circle cx="${22 + i * 14}" cy="82" r="5" fill="#0b4f9c"/>`;
    }
    return svgWrap(letterTile(pic, "#0b4f9c") + dots, name);
  }
  if (category === "urdu") return svgWrap(letterTile(pic, "#15803d"), name);
  return svgWrap(letterTile(pic, "#7c3aed"), name);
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
  data[category].forEach(([name, pic]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile";
    button.setAttribute("aria-label", name);
    // Native button + click: works with mouse click, touch tap and keyboard.
    button.innerHTML = svgPicture(category, name, pic);
    button.append(document.createTextNode(name));
    button.addEventListener("click", () => speak(name));
    box.appendChild(button);
  });
}

Object.keys(data).forEach((category) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = category[0].toUpperCase() + category.slice(1);
  button.addEventListener("click", () => show(category));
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

show("animals");

// Offline pack: cache once after first load, then play repeatedly offline.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // Offline cache is optional in the prototype; the page still works online.
    });
  });
}
