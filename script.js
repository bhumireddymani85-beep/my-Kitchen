// LOADER



// BACKGROUND IMAGES
const backgrounds = {
  home: [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1541544741938-0af808871cc0"
  ],
  menu: [
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  ],
  story: [
    "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba"
  ],
  visit: [
    "https://images.unsplash.com/photo-1551218808-94e220e084d2",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f"
  ]
};

let interval;

function startBg(id, el) {
  clearInterval(interval);
  let i = 0;
  el.style.backgroundImage = `url(${backgrounds[id][0]})`;

  interval = setInterval(() => {
    i = (i + 1) % backgrounds[id].length;
    el.style.backgroundImage = `url(${backgrounds[id][i]})`;
  }, 5000);
}

startBg("home", document.getElementById("homeBg"));

function openSection(id) {
  document.getElementById("home").style.display = "none";
  const section = document.getElementById(id);
  section.style.display = "block";
  startBg(id, section.querySelector(".bg"));
}

function goHome() {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.getElementById("home").style.display = "flex";
  startBg("home", document.getElementById("homeBg"));
}