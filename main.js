import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("hero-canvas");
const context = canvas.getContext("2d");

// Frame settings
const frameCount = 240;
const currentFrame = (index) => 
  `/frames/ezgif-frame-${(index + 1).toString().padStart(3, "0")}.jpg`;

const images = [];
const car = {
  frame: 0
};

// Resize canvas to cover window
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
}

window.addEventListener("resize", resize);

// Preload images
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// When the first image loads, draw it
images[0].onload = () => {
  resize();
};

function render() {
  const currentFrameIndex = Math.floor(car.frame);
  if (!images[currentFrameIndex]) return;
  const img = images[currentFrameIndex];
  
  // Calculate to mimic object-fit: cover
  const canvasRatio = canvas.width / canvas.height;
  const imgRatio = img.width / img.height;
  
  let drawWidth, drawHeight, offsetX = 0, offsetY = 0;
  
  if (canvasRatio > imgRatio) {
    drawWidth = canvas.width;
    drawHeight = canvas.width / imgRatio;
    offsetY = (canvas.height - drawHeight) / 2;
  } else {
    drawWidth = canvas.height * imgRatio;
    drawHeight = canvas.height;
    offsetX = (canvas.width - drawWidth) / 2;
  }
  
  // Clear and draw
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

// Ensure first frame is drawn once everything is loaded
window.onload = () => {
  resize();
  
  // 1. Scrub through the images on scroll
  gsap.to(car, {
    frame: frameCount - 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5, // Increased from 1 to 1.5 for a softer, more stable interpolation
      onUpdate: render // Update canvas
    }
  });

  // 2. Animate the text overlay (fade out and scale down as requested by prompt pattern)
  gsap.to(".hero-overlay", {
    opacity: 0,
    scale: 0.8,
    y: -50,
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom center",
      scrub: 1
    }
  });

  // 3. Animate About Section in
  gsap.to(".about-content", {
    opacity: 1,
    y: 0,
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 80%", // Start animating when the top of the about section is 80% down the viewport
      end: "top 30%",
      scrub: 1
    }
  });

  // 4. Populate and Animate Collections Section
  const collectionsGrid = document.querySelector(".collections-grid");
  const numCars = 0;
  const carNames = [];
  
  if (collectionsGrid) {
    for (let i = 1; i <= numCars; i++) {
      const card = document.createElement("div");
      card.className = "car-card";
      const carName = carNames[i-1] || `Apex Series ${i}`;
      
      card.innerHTML = `
        <div class="car-img-wrapper">
          <img src="/collection_transparent/car_${i}.png" alt="${carName}" />
        </div>
        <div class="car-info">
          <h3>${carName}</h3>
          <button class="view-btn">View Details</button>
        </div>
      `;
      collectionsGrid.appendChild(card);
    }
    
    // Animate the cards staggering in
    gsap.from(".car-card", {
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".collections-section",
        start: "top 70%",
      }
    });
  }
};
