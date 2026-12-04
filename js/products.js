// Product catalogue. To use real photos, add an image path to any product,
// e.g. image: "images/guitar.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  { id: 1, name: "Cat6 Ethernet Cable - 30m", category: "Cables", price: 180, hue: 24, featured: true,image: "images/img1.jpg", description: "High-speed Cat6 cable for fast , stable internet. Perfect for home and office." },  
  { id: 2, name: "RJ45 Connectors - Pack of 50", category: "Cables", price: 150, hue: 32, featured: false,image: "images/img5.jpg", description: "Gold-plated RJ45 plugs for clean, reliable connections everytime." },
  { id: 3, name: "RJ45 Crimping Tool", category: "Tools", price: 250, hue: 16, featured: true,image: "images/img3.jpg",  description: "Professional crimper for cutting, stripping and fixing RJ45 connectors" },
  { id: 4, name: "Network Cable Tester", category: "Tools", price: 200, hue: 210, featured: false,image: "images/img9.jpg",  description: "Quickly test and verify if your cableis wired correctly. Show faults and anomalies in seconds " },
  { id: 5, name: "Punch Down Tool", category: "Tools", price: 145, hue: 38, featured: true,image: "images/img4.jpg",  description: "For pushing wires into patch panels and keystone jacks neatly." },
  { id: 6, name: "Cable Stripper & Cutter", category: "Tools", price: 90, hue: 48, featured: false,image: "images/img8.jpg",  description: "Strip and cut cables without damaging the wires inside." },
  { id: 7, name: "TP-Link WiFi Router", category: "Routers & Switches", price: 600, hue: 12, featured: false,image: "images/img7.jpg",  description: "Fast dual-band Wifi router for home, school and small office" },
  { id: 8, name: "8-Port Netwok Switch", category: "Routers & Switches", price: 450, hue: 95, featured: false,image: "images/img10.jpg",  description: "Connect 8 devices with stable gigabit speed .Plug and Play" },
  { id: 9, name: "WiFi Extender / Access Point", category: "Routers & Switches", price: 420, hue: 50, featured: true,image: "images/img2.jpg",  description: "Extend your WiFi to every room. No more dead zone" },
  { id: 10, name: "9U Network Rack Cabinet", category: "Racks", price: 1200, hue: 190, featured: false,image: "images/img11.jpg",  description: "Strong wall-mount rack to keep your switch and patch panel safe and tidy." },
  { id: 11, name: "24-Port Patch Panel ", category: "Racks", price: 340, hue: 220, featured: false,image: "images/img12.jpg",  description: "Organize 24 network pons in one clean panel foreasy management." },
  { id: 12, name: "Networking Starter Kit", category: "Racks", price: 550, hue: 260, featured: false,image: "images/img13.jpg",  description: "Starter Kit: Crimping Tool + Tester + 50 connectors + 35m Cable. Designated for students only!!" },
  { id: 13, name: "Fiber Optic Patch Cord", category: "Cables", price: 145, hue: 330, featured: true,image: "images/img6.jpg",  description: "Super-High-speed fibre patch cord for fast long-distance connection." },
  { id: 14, name: "Cable Manager - 1U", category: "Racks", price: 125, hue: 140, featured: false,image: "images/img14.jpg",  description: "Keep your cables neat and tidy inside the rack . No tangles." },
  { id: 15, name: "Cat5e Ethernet Cable - 30m", category: "Cables", price: 100, hue: 24, featured: true,image: "images/img15.jpg", description: "Low-speed Cat5e cable for basic connections eg.CCTV cameras" },
  { id: 16, name: "CCTV Cameras", category: "IOT/SECURITY", price: 500, hue: 24, featured: true,image: "images/img16.jpg", description: "1080p HD PTZ CCTV Camera for Maximum surveillance and security" },
  { id: 17, name: "Finger-print Door Access ", category: "IOT/SECURITY", price: 700, hue: 24, featured: true,image: "images/img17.jpg", description: "A finger print access door for preventing intruders " },
  { id: 18, name: "Motion Sensor Alarm", category: "IOT/SECURITY", price: 400, hue: 24, featured: true,image: "images/img18.jpg", description: "Detects Strangers faster than a dog" },
  

];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))]

function formatPrice(n) {
  return "GHC" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
