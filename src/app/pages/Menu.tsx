import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { cn } from "@/lib/utils";
import { MenuHero3D } from "../components/MenuHero3D";
import { ProductDetailModal } from "../components/ProductDetailModal";
import { motion } from "motion/react";
import { Search } from "lucide-react";

const categories = ["All", "Beverages", "Desserts", "Snacks", "Veg", "Non-Veg", "Vegan"];

const menuItems = [
  // --- BEVERAGES (20 Items) ---
  // Veg/Vegan Beverages
  {
    id: "b1",
    name: "Matcha Cloud Latte",
    price: 240,
    description: "Premium matcha with silky almond milk foam",
    image: "/images/matcha-cloud-latte.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Matcha Powder", "Almond Milk", "Vanilla Syrup", "Hot Water"],
  },
  {
    id: "b2",
    name: "Latte Heart",
    price: 200,
    description: "Classic latte with beautiful latte art",
    image: "/images/latte-heart.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Espresso", "Steamed Milk", "Milk Foam"],
  },
  {
    id: "b3",
    name: "Bubble Tea Special",
    price: 260,
    description: "Creamy milk tea with chewy tapioca pearls",
    image: "/images/bubble-tea-special.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Black Tea", "Milk", "Tapioca Pearls", "Brown Sugar Syrup"],
  },
  {
    id: "b4",
    name: "Cappuccino Delight",
    price: 220,
    description: "Rich espresso with steamed milk and foam art",
    image: "/images/cappuccino-delight.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Espresso", "Steamed Milk", "Foam", "Cocoa Powder"],
  },
  {
    id: "b5",
    name: "Iced Lavender Latte",
    price: 260,
    description: "Refreshing iced latte with lavender syrup",
    image: "/images/iced-lavender-latte.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Espresso", "Lavender Syrup", "Oat Milk", "Ice"],
  },
  {
    id: "b6",
    name: "Strawberry Milkshake",
    price: 240,
    description: "Creamy milkshake made with fresh strawberries",
    image: "/images/strawberry-milkshake.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Fresh Strawberries", "Vanilla Ice Cream", "Milk", "Whipped Cream"],
  },
  {
    id: "b7",
    name: "Mango Smoothie",
    price: 280,
    description: "Tropical mango smoothie with coconut milk",
    image: "/images/mango-smoothie.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Mango Chunks", "Coconut Milk", "Agave Syrup", "Ice"],
  },
  {
    id: "b8",
    name: "Hot Chocolate",
    price: 200,
    description: "Rich hot chocolate topped with marshmallows",
    image: "/images/hot-chocolate.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Cocoa Powder", "Milk", "Sugar", "Marshmallows"],
  },
  {
    id: "b9",
    name: "Peach Iced Tea",
    price: 180,
    description: "Freshly brewed iced tea with peach slices",
    image: "/images/peach-iced-tea.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Black Tea", "Peach Syrup", "Lemon Slice", "Mint Leaves", "Ice"],
  },
  {
    id: "b10",
    name: "Blueberry Smoothie",
    price: 280,
    description: "Antioxidant-rich blueberry smoothie",
    image: "/images/blueberry-smoothie.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Blueberries", "Banana", "Almond Milk", "Chia Seeds"],
  },
  {
    id: "b11",
    name: "Caramel Macchiato",
    price: 240,
    description: "Espresso with vanilla and caramel drizzle",
    image: "/images/caramel-macchiato.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Espresso", "Vanilla Syrup", "Steamed Milk", "Caramel Sauce"],
  },
  {
    id: "b12",
    name: "Green Tea Frappe",
    price: 260,
    description: "Blended green tea with whipped cream",
    image: "/images/green-tea-frappe.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Matcha Powder", "Milk", "Ice", "Whipped Cream", "Sugar"],
  },
  {
    id: "b13",
    name: "Watermelon Juice",
    price: 220,
    description: "Freshly squeezed refreshing watermelon juice",
    image: "/images/watermelon-juice.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Fresh Watermelon", "Mint", "Lime Juice", "Ice"],
  },
  {
    id: "b14",
    name: "Oreo Shake",
    price: 260,
    description: "Thick milkshake blended with Oreo cookies",
    image: "/images/oreo-shake.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Oreo Cookies", "Vanilla Ice Cream", "Milk", "Chocolate Syrup"],
  },
  {
    id: "b15",
    name: "Lemonade",
    price: 160,
    description: "Classic refreshing lemonade with mint",
    image: "/images/lemonade.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Lemon Juice", "Sugar Syrup", "Water", "Mint Leaves", "Ice"],
  },
  {
    id: "b16",
    name: "Chai Latte",
    price: 200,
    description: "Spiced tea concentrate with steamed milk",
    image: "/images/chai-latte.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Black Tea Concentrate", "Spices (Cinnamon, Cardamom)", "Steamed Milk", "Honey"],
  },
  {
    id: "b17",
    name: "Cold Brew",
    price: 220,
    description: "Smooth slow-steeped cold coffee",
    image: "/images/cold-brew.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Coarse Ground Coffee", "Cold Water", "Ice"],
  },
  {
    id: "b18",
    name: "Coconut Water",
    price: 180,
    description: "Fresh tender coconut water",
    image: "/images/coconut-water.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["100% Tender Coconut Water"],
  },
  {
    id: "b19",
    name: "Berry Hibiscus Tea",
    price: 200,
    description: "Herbal tea with berry and hibiscus flavors",
    image: "/images/berry-hibiscus-tea.jpeg",
    category: "Beverages",
    tags: ["Veg", "Vegan"],
    ingredients: ["Hibiscus Tea Bag", "Mixed Berries", "Hot Water", "Honey"],
  },
  {
    id: "b20",
    name: "Vanilla Bean Frappe",
    price: 240,
    description: "Creamy vanilla blended ice drink",
    image: "/images/vanilla-bean-frappe.jpeg",
    category: "Beverages",
    tags: ["Veg"],
    ingredients: ["Vanilla Bean Powder", "Milk", "Ice", "Whipped Cream"],
  },

  // --- DESSERTS (20 Items) ---
  {
    id: "d1",
    name: "Strawberry Dream Cake",
    price: 350,
    description: "Fluffy vanilla cake with fresh strawberry cream",
    image: "/images/strawberry-dream-cake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Sugar", "Butter", "Eggs", "Fresh Strawberries", "Heavy Cream"],
  },
  {
    id: "d2",
    name: "Pink Velvet Cupcake",
    price: 180,
    description: "Adorable cupcake with cream cheese frosting",
    image: "/images/pink-velvet-cupcake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Cocoa Powder", "Buttermilk", "Cream Cheese", "Sugar", "Food Coloring"],
  },
  {
    id: "d3",
    name: "Rainbow Macarons",
    price: 280,
    description: "Assorted flavors of delicate French macarons",
    image: "/images/rainbow-macarons.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Almond Flour", "Egg Whites", "Sugar", "Buttercream Filling", "Food Coloring"],
  },
  {
    id: "d4",
    name: "Classic Tiramisu",
    price: 320,
    description: "Italian coffee-soaked ladyfingers with mascarpone",
    image: "/images/classic-tiramisu.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Ladyfingers", "Espresso", "Mascarpone Cheese", "Eggs", "Cocoa Powder", "Sugar"],
  },
  {
    id: "d5",
    name: "Japanese Cheesecake",
    price: 300,
    description: "Light and fluffy cotton-soft cheesecake",
    image: "/images/japanese-cheesecake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Cream Cheese", "Butter", "Milk", "Eggs", "Flour", "Cornstarch", "Sugar"],
  },
  {
    id: "d6",
    name: "Chocolate Lava Cake",
    price: 350,
    description: "Warm chocolate cake with a gooey molten center",
    image: "/images/chocolate-lava-cake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour"],
  },
  {
    id: "d7",
    name: "Vegan Brownie",
    price: 200,
    description: "Fudgy chocolate brownie made without dairy",
    image: "/images/vegan-brownie.jpeg",
    category: "Desserts",
    tags: ["Veg", "Vegan"],
    ingredients: ["Flour", "Cocoa Powder", "Sugar", "Oil", "Flax Egg", "Chocolate Chips"],
  },
  {
    id: "d8",
    name: "Lemon Tart",
    price: 240,
    description: "Zesty lemon curd in a buttery pastry shell",
    image: "/images/lemon-tart.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Butter", "Sugar", "Eggs", "Lemon Juice", "Lemon Zest"],
  },
  {
    id: "d9",
    name: "Blueberry Muffin",
    price: 160,
    description: "Soft muffin bursting with fresh blueberries",
    image: "/images/blueberry-muffin.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Sugar", "Butter", "Eggs", "Milk", "Fresh Blueberries", "Baking Powder"],
  },
  {
    id: "d10",
    name: "Cinnamon Roll",
    price: 180,
    description: "Warm roll with cinnamon swirl and icing",
    image: "/images/cinnamon-roll.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Yeast", "Milk", "Butter", "Cinnamon", "Brown Sugar", "Cream Cheese Glaze"],
  },
  {
    id: "d11",
    name: "Mango Mousse",
    price: 260,
    description: "Light and airy mango mousse dessert",
    image: "/images/mango-mousse.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Mango Puree", "Heavy Cream", "Sugar", "Gelatin"],
  },
  {
    id: "d12",
    name: "Panna Cotta",
    price: 280,
    description: "Silky Italian cream dessert with berry coulis",
    image: "/images/panna-cotta.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Heavy Cream", "Milk", "Sugar", "Gelatin", "Vanilla Bean", "Berry Sauce"],
  },
  {
    id: "d13",
    name: "Red Velvet Cake",
    price: 300,
    description: "Classic red velvet cake with cream cheese frosting",
    image: "/images/red-velvet-cake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Cocoa Powder", "Buttermilk", "Vinegar", "Red Food Coloring", "Cream Cheese Frosting"],
  },
  {
    id: "d14",
    name: "Apple Pie",
    price: 240,
    description: "Traditional pie with spiced apple filling",
    image: "/images/apple-pie.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Apples", "Flour", "Butter", "Sugar", "Cinnamon", "Nutmeg"],
  },
  {
    id: "d15",
    name: "Vegan Coconut Tart",
    price: 260,
    description: "Creamy coconut tart with a nutty crust",
    image: "/images/vegan-coconut-tart.jpeg",
    category: "Desserts",
    tags: ["Veg", "Vegan"],
    ingredients: ["Coconut Milk", "Almond Flour", "Dates", "Maple Syrup", "Coconut Oil", "Cornstarch"],
  },
  {
    id: "d16",
    name: "Chocolate Chip Cookie",
    price: 140,
    description: "Chewy cookie loaded with chocolate chips",
    image: "/images/chocolate-chip-cookie.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Butter", "Brown Sugar", "Chocolate Chips", "Eggs", "Vanilla"],
  },
  {
    id: "d17",
    name: "Eclair",
    price: 200,
    description: "Choux pastry filled with cream and topped with chocolate",
    image: "/images/eclair.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Butter", "Eggs", "Pastry Cream", "Chocolate Ganache"],
  },
  {
    id: "d18",
    name: "Fruit Tart",
    price: 260,
    description: "Pastry shell filled with custard and topped with fresh fruit",
    image: "/images/fruit-tart.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Flour", "Butter", "Sugar", "Custard Cream", "Seasonal Fruits (Kiwi, Strawberry, Blueberry)"],
  },
  {
    id: "d19",
    name: "Vegan Banana Bread",
    price: 160,
    description: "Moist banana bread slice",
    image: "/images/vegan-banana-bread.jpeg",
    category: "Desserts",
    tags: ["Veg", "Vegan"],
    ingredients: ["Ripe Bananas", "Flour", "Sugar", "Oil", "Baking Soda", "Walnuts"],
  },
  {
    id: "d20",
    name: "Carrot Cake",
    price: 260,
    description: "Spiced carrot cake with walnut crunch",
    image: "/images/carrot-cake.jpeg",
    category: "Desserts",
    tags: ["Veg"],
    ingredients: ["Carrots", "Flour", "Sugar", "Oil", "Eggs", "Walnuts", "Cinnamon", "Cream Cheese Frosting"],
  },

  // --- SNACKS (20 Items) ---
  {
    id: "s1",
    name: "Avocado Toast",
    price: 360,
    description: "Fresh avocado on artisan bread with cherry tomatoes",
    image: "/images/avocado-toast.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Sourdough Bread", "Ripe Avocado", "Cherry Tomatoes", "Lemon Juice", "Chili Flakes"],
  },
  {
    id: "s2",
    name: "Butter Croissant",
    price: 180,
    description: "Flaky French pastry baked fresh daily",
    image: "/images/butter-croissant.jpeg",
    category: "Snacks",
    tags: ["Veg"],
    ingredients: ["Flour", "Butter", "Yeast", "Sugar", "Milk", "Salt"],
  },
  {
    id: "s3",
    name: "Chicken Sandwich",
    price: 400,
    description: "Grilled chicken breast with lettuce and mayo",
    image: "/images/chicken-sandwich.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Chicken Breast", "Ciabatta Bread", "Lettuce", "Tomato", "Mayonnaise"],
  },
  {
    id: "s4",
    name: "Ham and Cheese Croissant",
    price: 300,
    description: "Buttery croissant filled with ham and swiss cheese",
    image: "/images/ham-and-cheese-croissant.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Croissant", "Ham Slices", "Swiss Cheese"],
  },
  {
    id: "s5",
    name: "Veggie Wrap",
    price: 320,
    description: "Tortilla wrap filled with fresh grilled vegetables",
    image: "/images/veggie-wrap.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Tortilla Wrap", "Bell Peppers", "Zucchini", "Hummus", "Spinach"],
  },
  {
    id: "s6",
    name: "Tuna Salad",
    price: 380,
    description: "Fresh tuna salad on a bed of greens",
    image: "/images/tuna-salad.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Canned Tuna", "Mayonnaise", "Celery", "Red Onion", "Mixed Greens"],
  },
  {
    id: "s7",
    name: "Cheese Toastie",
    price: 240,
    description: "Grilled cheese sandwich with cheddar and mozzarella",
    image: "/images/cheese-toastie.jpeg",
    category: "Snacks",
    tags: ["Veg"],
    ingredients: ["Bread", "Cheddar Cheese", "Mozzarella Cheese", "Butter"],
  },
  {
    id: "s8",
    name: "Smoked Salmon Bagel",
    price: 440,
    description: "Toasted bagel with cream cheese and smoked salmon",
    image: "/images/smoked-salmon-bagel.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Bagel", "Cream Cheese", "Smoked Salmon", "Capers", "Red Onion", "Dill"],
  },
  {
    id: "s9",
    name: "Quiche Lorraine",
    price: 340,
    description: "Savory tart with bacon and egg custard",
    image: "/images/quiche-lorraine.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Pie Crust", "Eggs", "Heavy Cream", "Bacon", "Gruyere Cheese"],
  },
  {
    id: "s10",
    name: "Vegan Burger",
    price: 480,
    description: "Plant-based patty with fresh toppings",
    image: "/images/vegan-burger.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Plant-based Patty", "Burger Bun", "Lettuce", "Tomato", "Vegan Mayo", "Pickles"],
  },
  {
    id: "s11",
    name: "Caesar Salad",
    price: 360,
    description: "Romaine lettuce with croutons and parmesan",
    image: "/images/caesar-salad.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Romaine Lettuce", "Croutons", "Parmesan Cheese", "Caesar Dressing (contains anchovies)"],
  },
  {
    id: "s12",
    name: "French Fries",
    price: 180,
    description: "Crispy golden salted fries",
    image: "/images/french-fries.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Potatoes", "Oil", "Salt"],
  },
  {
    id: "s13",
    name: "Chicken Nuggets",
    price: 260,
    description: "Breaded chicken bites with dipping sauce",
    image: "/images/chicken-nuggets.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Chicken Breast", "Breadcrumbs", "Spices", "BBQ Sauce"],
  },
  {
    id: "s14",
    name: "Bruschetta",
    price: 280,
    description: "Toasted bread topped with tomato and basil",
    image: "/images/bruschetta.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Baguette Slices", "Tomatoes", "Fresh Basil", "Garlic", "Olive Oil", "Balsamic Glaze"],
  },
  {
    id: "s15",
    name: "Club Sandwich",
    price: 420,
    description: "Triple-decker sandwich with chicken, bacon, and lettuce",
    image: "/images/club-sandwich.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Bread", "Chicken Breast", "Bacon", "Lettuce", "Tomato", "Mayonnaise"],
  },
  {
    id: "s16",
    name: "Spring Rolls",
    price: 240,
    description: "Crispy rolls filled with vegetables",
    image: "/images/spring-rolls.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Spring Roll Wrappers", "Cabbage", "Carrots", "Glass Noodles", "Sweet Chili Sauce"],
  },
  {
    id: "s17",
    name: "Beef Sliders",
    price: 440,
    description: "Mini beef burgers with cheese",
    image: "/images/beef-sliders.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["Mini Buns", "Beef Patties", "Cheddar Cheese", "Pickles", "Ketchup"],
  },
  {
    id: "s18",
    name: "Falafel Wrap",
    price: 340,
    description: "Pita wrap with crispy falafel balls",
    image: "/images/falafel-wrap.jpeg",
    category: "Snacks",
    tags: ["Veg", "Vegan"],
    ingredients: ["Pita Bread", "Falafel Balls", "Hummus", "Cucumber", "Tomato", "Tahini Sauce"],
  },
  {
    id: "s19",
    name: "Fish and Chips",
    price: 500,
    description: "Battered fish fillets with fries",
    image: "/images/fish-and-chips.jpeg",
    category: "Snacks",
    tags: ["Non-Veg"],
    ingredients: ["White Fish Fillets", "Batter Mix", "Potatoes", "Tartar Sauce", "Lemon"],
  },
  {
    id: "s20",
    name: "Garlic Bread",
    price: 160,
    description: "Toasted baguette slices with garlic butter",
    image: "/images/garlic-bread.jpeg",
    category: "Snacks",
    tags: ["Veg"],
    ingredients: ["Baguette", "Butter", "Garlic", "Parsley"],
  },
];

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof menuItems[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    // Search filter
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    // Category filter
    if (selectedCategory === "All") return true;
    if (["Veg", "Non-Veg", "Vegan"].includes(selectedCategory)) {
      return item.tags.includes(selectedCategory);
    }
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-8 relative">
          <MenuHero3D />
          <div className="relative z-10 pt-20">
            <h1 className="text-5xl md:text-6xl font-['Pacifico'] mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent drop-shadow-sm">
              Our Menu
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our delicious selection of handcrafted treats and beverages
            </p>
          </div>
        </div>

        {/* 3D Search Bar */}
        <div className="relative z-20 max-w-md mx-auto mb-10">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative bg-card/80 backdrop-blur-xl border border-primary/20 rounded-full shadow-lg flex items-center px-6 py-3 transition-all duration-300 focus-within:shadow-primary/20 focus-within:scale-105 focus-within:border-primary/50">
              <Search className="w-5 h-5 text-muted-foreground mr-3" />
              <input
                type="text"
                placeholder="Search for treats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground/70"
              />
            </div>
          </motion.div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 relative z-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all hover:scale-105",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-card text-foreground hover:bg-muted border border-border"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count - Removed */}
        {/* <div className="text-center mb-8 relative z-10">
          <p className="text-muted-foreground">
            Showing {filteredItems.length} delicious{" "}
            {filteredItems.length === 1 ? "item" : "items"}
          </p>
        </div> */}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
          {filteredItems.map((item) => (
            <ProductCard 
              key={item.id} 
              {...item} 
              onClick={() => setSelectedProduct(item)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 relative z-10">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold mb-2">No items found</h3>
            <p className="text-muted-foreground">
              Try selecting a different category
            </p>
          </div>
        )}
      </div>

      <ProductDetailModal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </div>
  );
}
