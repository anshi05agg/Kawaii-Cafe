# 🌸 Kawaii Café — Sweet Moments, Softer Smiles 🌸

Welcome to **Kawaii Café**, a charming, fully-responsive frontend e-commerce web application designed with a delightful pastel aesthetic. Perfect for a cozy café, this project allows users to browse treats, filter items by category, and manage a persistent shopping cart.

---

## 🎨 Website Previews

Here is a look at the beautiful pastel-themed user interface:

### 🏠 Home Page
*Features a fluid hero carousel, interactive category cards, featured treats, and a sliding cart drawer.*
![Kawaii Café Home Page](screenshots/home.png)

### 🛍️ Product Catalog
*Interactive products grid with live category filtering (Coffee, Tea, Food) and real-time cart addition.*
![Kawaii Café Products Page](screenshots/products.png)

---

## ✨ Features

- **🌸 Pastel Design System**: Crafted with custom vanilla CSS variables, combining soft pinks, lavenders, and pastel mint greens to create a premium, cozy look.
- **📱 Fluid Responsiveness**: Designed using modern layout techniques (CSS Flexbox and CSS Grid), ensuring a flawless experience on smartphones, tablets, and desktop computers.
- **🛒 Dynamic Shopping Cart**:
  - Sliding side-panel drawer for cart management.
  - Real-time subtotal calculation in Indian Rupees (₹).
  - Modify quantities or remove items directly within the drawer.
  - Cart data is persisted locally using browser local storage, keeping items saved across page refreshes.
- **🎠 SwiperJS Integration**: High-performance touch sliders for both the main Hero banner and the New Arrivals section.
- **📂 JSON-Driven Catalog**: Product inventory is managed in a separate JSON file (`products.json`), making updates to prices, descriptions, and images easy.

---

## 🛠️ Technology Stack

- **HTML5**: Structured using semantic tags (e.g., `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3 (Vanilla)**: Fully-custom stylesheets utilizing a centralized color token system, smooth transition effects, and micro-animations.
- **JavaScript (ES6+)**: Handles UI interactivity, Swiper initialization, product search/filtering, cart calculations, and local storage integration.
- **SwiperJS**: 3rd-party library utilized for carousel slides.
- **Google Fonts**: Montserrat & PT Sans for clean, modern typography.

---

## 📂 Directory Structure

```text
Mine/
├── site/
│   ├── index.html            # Home page containing the hero slider & featured items
│   ├── products.html         # Shop page with interactive category filters
│   ├── about.html            # Team & story page
│   └── assets/
│       ├── css/
│       │   └── style.css     # Central CSS styles & design system tokens
│       ├── js/
│       │   └── main.js       # Core cart state management & DOM logic
│       └── data/
│           └── products.json # Database of café products
├── screenshots/
│   ├── home.png              # Mockup/Screenshot of the Home Page
│   └── products.png          # Mockup/Screenshot of the Shop Page
└── README.md                 # Project documentation
```

---

## 🚀 How to Run Locally

To run the application locally without encountering browser CORS security restrictions (which block loading `products.json` if you open HTML files directly via double-click), you can serve the files using a local HTTP server:

### 1️⃣ One-Click Execution (Recommended)
- **Windows Users**: Simply double-click the **`run.bat`** file in the project folder.
- **Mac/Linux Users**: Run the script **`run.sh`** in your terminal:
  ```bash
  chmod +x run.sh
  ./run.sh
  ```
*These scripts will check if Python is installed, start a local HTTP server on port `8000`, and automatically open `http://localhost:8000` in your default browser.*

### 2️⃣ Manual Execution
If you prefer running commands manually:

#### Option A: Python (Zero Install)
1. Serve the `site/` folder using Python:
   ```bash
   python -m http.server 8000 --directory site
   ```
2. Open **`http://localhost:8000`** in your web browser.

#### Option B: Node.js & NPM (For Developers)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs Vite):
   ```bash
   npm run dev
   ```
3. Or serve the production build:
   ```bash
   npm start
   ```

---

## 👩‍💻 Credits & Team

- **Anshika Aggarwal** - Frontend Developer 🌸

---

## 📄 License

This project is open-source and free to use for educational and personal purposes.
