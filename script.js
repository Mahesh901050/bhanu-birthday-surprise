// Create the heart-shaped crown of the friendship tree.
const treeHearts = document.getElementById("treeHearts");
const heartPoints = [];
for (let t = 0; t < Math.PI * 2; t += 0.20) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
  heartPoints.push({x: 180 + x*7.0, y: 112 - y*6.7});
}
heartPoints.forEach((p, i) => {
  const ns = "http://www.w3.org/2000/svg";
  const el = document.createElementNS(ns, "text");
  el.setAttribute("x", p.x); el.setAttribute("y", p.y);
  el.setAttribute("text-anchor", "middle"); el.setAttribute("font-size", i%3===0 ? "18" : "14");
  el.setAttribute("fill", ["#f28caf","#e85c91","#ffc0d3","#d94c82"][i%4]);
  el.setAttribute("class", "tree-heart"); el.setAttribute("style", `animation-delay:${i*0.018}s`);
  el.textContent = "♥"; treeHearts.appendChild(el);
});

// Floating decorative balloons in the background.
const balloonLayer = document.getElementById("balloonLayer");
const balloonColors = ["#ef8db1", "#f6b5a5", "#c7a5db", "#f2d17c"];
for (let i = 0; i < 13; i++) {
  const b = document.createElement("span");
  b.className = "float-balloon";
  b.style.left = `${Math.random()*100}%`;
  b.style.background = balloonColors[i % balloonColors.length];
  b.style.animationDuration = `${15 + Math.random()*17}s`;
  b.style.animationDelay = `${-Math.random()*25}s`;
  balloonLayer.appendChild(b);
}

// Interactive sections.
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("tree").scrollIntoView({behavior:"smooth"});
});

document.getElementById("wishBtn").addEventListener("click", () => {
  document.querySelector(".cake").classList.add("blown");
  document.getElementById("wishMessage").textContent = "Wish sent into the universe! May it come true, Bhanu! ✨";
  document.getElementById("wishBtn").textContent = "Wish made! 💗";
});

document.querySelectorAll(".wish-balloon").forEach(balloon => {
  balloon.addEventListener("click", () => {
    document.getElementById("balloonMessage").textContent = balloon.dataset.wish;
    balloon.classList.add("popped");
  });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("surpriseText").hidden = false;
  document.getElementById("surpriseBtn").textContent = "Surprise opened 💖";
  confettiHearts();
});

// A tiny original melody made with Web Audio; no music file or paid service needed.
// Browsers require a tap before sound can start. Use the Music button to toggle.
let audioContext, musicTimer, noteIndex = 0, musicOn = false;
const notes = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
function playNote() {
  if (!musicOn || !audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine"; osc.frequency.value = notes[noteIndex++ % notes.length];
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.055, audioContext.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.48);
  osc.connect(gain); gain.connect(audioContext.destination);
  osc.start(); osc.stop(audioContext.currentTime + 0.5);
}
document.getElementById("musicBtn").addEventListener("click", async () => {
  const btn = document.getElementById("musicBtn");
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") await audioContext.resume();
  musicOn = !musicOn;
  if (musicOn) { playNote(); musicTimer = setInterval(playNote, 550); btn.textContent = "♫ Music: on"; }
  else { clearInterval(musicTimer); btn.textContent = "♫ Music: off"; }
});

function confettiHearts() {
  for (let i = 0; i < 28; i++) {
    const h = document.createElement("span");
    h.textContent = ["♥","♡","✦"][i%3];
    h.style.cssText = `position:fixed;z-index:20;left:${Math.random()*100}vw;top:${45+Math.random()*35}vh;color:${["#e94d83","#ffb6d0","#f0a68e"][i%3]};font-size:${14+Math.random()*22}px;pointer-events:none;transition:transform 2s ease,opacity 2s ease`;
    document.body.appendChild(h);
    requestAnimationFrame(() => { h.style.transform = `translateY(-${120+Math.random()*300}px) rotate(${Math.random()*360}deg)`; h.style.opacity = "0"; });
    setTimeout(() => h.remove(), 2200);
  }
}
// Click photos to enlarge
document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.querySelector(".gallery");

    if (!gallery) return;

    const lightbox = document.createElement("div");
    lightbox.className = "photo-lightbox";

    const enlargedImage = document.createElement("img");
    lightbox.appendChild(enlargedImage);

    document.body.appendChild(lightbox);

    gallery.querySelectorAll("img").forEach(photo => {
        photo.addEventListener("click", () => {
            enlargedImage.src = photo.src;
            enlargedImage.alt = photo.alt;
            lightbox.classList.add("active");
        });
    });

    lightbox.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
});
// Bhanu Birthday Music Player
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    try {
        if (music.paused) {
            await music.play();
            musicBtn.textContent = "♫ Music: on";
        } else {
            music.pause();
            musicBtn.textContent = "♫ Music: off";
        }
    } catch (error) {
        console.error("Music error:", error);
        alert("Music could not start. Check the MP3 file.");
    }
});