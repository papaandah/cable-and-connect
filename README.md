# Reed & String — Online Instrument Shop

Built with plain HTML, CSS, and JavaScript.

## Folder Structure
- `index.html` — Landing page (hero, perks, bestsellers, sections, about, cart drawer)
- `shop.html` — Full collection page with category filter chips, search box, sort dropdown, and cart drawer
- `css/styles.css` — Shared styling and responsive layout
- `js/products.js` — Instrument catalogue and card/media helper functions
- `js/home.js` — Populates featured bestsellers and category tiles on `index.html`
- `js/shop.js` — Handles filtering, search, sorting, and URL query syncing on `shop.html`
- `js/cart.js` — Manages `localStorage` cart state, drawer rendering, toast notifications, and mobile menu toggle
- `images/` — Drop your product photos here and set `image: "images/your-file.jpg"` on matching items in `js/products.js`

## Running Locally
Open `index.html` in your browser or use the Live Server extension in VS Code.
