import { useState, useRef } from "react";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "./Button";
import { useCart } from "../context/CartContext";
import { cn } from "../../lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  onClick?: () => void;
}

export function ProductCard({
  id,
  name,
  price,
  description,
  image,
  category,
  onClick,
}: ProductCardProps) {
  const { addToCart, updateQuantity, cart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const cartItem = cart.find((item) => item.id === id);
  const quantity = cartItem ? cartItem.quantity : 0;

  // 3D Hover Effect Logic
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal when adding to cart
    setIsAdding(true);
    addToCart({ id, name, price, image, category });
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={onClick}
      className="group bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-border cursor-pointer h-full flex flex-col relative"
    >
      <div 
        style={{ transform: "translateZ(50px)" }} 
        className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" 
      />

      {/* Image */}
      <div 
        className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 flex items-center justify-center p-4"
        style={{ transform: "translateZ(20px)" }}
      >
        <motion.img
          src={image}
          alt={name}
          style={{ transform: "translateZ(30px)" }}
          className="w-full h-full object-contain drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300"
        />
        <div 
          className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium z-10 shadow-sm"
          style={{ transform: "translateZ(40px)" }}
        >
          ₹{price}
        </div>
      </div>

      {/* Content */}
      <div 
        className="p-5 space-y-4 flex-1 flex flex-col justify-between bg-card"
        style={{ transform: "translateZ(20px)" }}
      >
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {/* Quantity Selector / Add Button */}
        <div className="flex items-center justify-end pt-2">
          {quantity > 0 ? (
            <div className="flex items-center space-x-2 bg-muted rounded-full p-1 shadow-inner">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                   e.stopPropagation();
                   updateQuantity(id, quantity - 1);
                }}
                className="w-8 h-8 rounded-full bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center shadow-sm"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </motion.button>
              <span className="w-8 text-center font-medium tabular-nums">{quantity}</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                   e.stopPropagation();
                   updateQuantity(id, quantity + 1);
                }}
                className="w-8 h-8 rounded-full bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center shadow-sm"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>
          ) : (
            <Button
              onClick={handleAddToCart}
              size="sm"
              disabled={isAdding}
              className={cn(
                "flex items-center gap-2 shadow-sm relative z-30 w-full justify-center",
                isAdding && "animate-pulse"
              )}
            >
              <ShoppingCart className="w-4 h-4" />
              {isAdding ? "Added!" : "Add to Cart"}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
