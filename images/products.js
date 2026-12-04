// Product catalogue. To use real photos, add an image path to any product,
// e.g. image: "images/guitar.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  { id: 1, name: "Spruce Acoustic Guitar", category: "Strings", price: 320, hue: 24, featured: true, image: "images/img1.jpg", description: "Solid Sitka spruce top with warm mahogany back and sides." },
  { id: 2, name: "Koa Concert Ukulele", category: "Strings", price: 115, hue: 32, featured: false, image: "images/img2.jpg", description: "Hand-rubbed satin finish with fluorocarbon strings." },
  { id: 3, name: "Maple Student Violin", category: "Strings", price: 240, hue: 16, featured: true, image: "images/img3.jpg", description: "Carved spruce and maple, includes Brazilwood bow and case." },
  { id: 4, name: "Vintage Electric Bass", category: "Strings", price: 450, hue: 210, featured: false, image: "images/img4.jpg", description: "Alder body with split-coil pickup for deep, punchy low end." },
  { id: 5, name: "Birch Cajon Box Drum", category: "Percussion", price: 135, hue: 38, featured: true, image: "images/img5.jpg", description: "Adjustable internal snare wires with crisp bass response." },
  { id: 6, name: "Hammered Brass Snare", category: "Percussion", price: 290, hue: 48, featured: false, image: "images/img6.jpg", description: "14 × 5.5 inch shell with die-cast hoops and warm overtones." },
  { id: 7, name: "Carved Mahogany Djembe", category: "Percussion", price: 160, hue: 12, featured: false, image: "images/img7.jpg", description: "Rope-tuned goatskin head, 12-inch playing surface." },
  { id: 8, name: "African Thumb Kalimba", category: "Percussion", price: 42, hue: 95, featured: false, image: "images/img8.jpg", description: "17-key solid walnut body tuned to C major." },
  { id: 9, name: "Brass Tenor Saxophone", category: "Wind", price: 680, hue: 50, featured: true, image: "images/img9.jpg", description: "Gold-lacquered body with high F# key and hard case." },
  { id: 10, name: "Blues Diatonic Harmonica", category: "Wind", price: 36, hue: 190, featured: false, image: "images/img10.jpg", description: "Phosphor bronze reeds in the key of C with pearwood comb." },
  { id: 11, name: "Silver Concert Flute", category: "Wind", price: 310, hue: 220, featured: false, image: "images/img11.jpg", description: "Closed-hole plateau keys with offset G for easy reach." },
  { id: 12, name: "Compact 49-Key MIDI Synth", category: "Studio", price: 185, hue: 260, featured: false, image: "images/img12.jpg", description: "Velocity-sensitive keys with 8 assignable rotary knobs." },
  { id: 13, name: "Cardioid Condenser Mic", category: "Studio", price: 145, hue: 330, featured: true, image: "images/img13.jpg", description: "Large-diaphragm studio mic for vocals and acoustic instruments." },
  { id: 14, name: "Analog Tape Delay Pedal", category: "Studio", price: 125, hue: 140, featured: false, image: "images/img14.jpg", description: "True-bypass stompbox with warm, organic echo repeats." }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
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
