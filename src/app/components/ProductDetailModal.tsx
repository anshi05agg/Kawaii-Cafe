import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./Button";
import { Badge } from "./ui/badge";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
    tags: string[];
    ingredients?: string[];
  } | null;
}

export function ProductDetailModal({ isOpen, onClose, product }: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-none shadow-2xl overflow-hidden p-0">
        <div className="grid md:grid-cols-2 h-full">
          {/* Image Section */}
          <div className="relative bg-muted/30 p-6 flex items-center justify-center">
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain max-h-[300px] drop-shadow-xl"
            />
          </div>

          {/* Details Section */}
          <div className="p-8 flex flex-col justify-center">
            <DialogHeader className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  {product.category}
                </Badge>
                <span className="text-2xl font-bold text-primary">₹{product.price}</span>
              </div>
              <DialogTitle className="text-3xl font-['Pacifico'] text-foreground mb-2">
                {product.name}
              </DialogTitle>
              <div className="flex gap-2 mb-4">
                {product.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 text-foreground/80">Description</h4>
                <DialogDescription className="text-base leading-relaxed">
                  {product.description}
                </DialogDescription>
              </div>

              {product.ingredients && (
                <div>
                  <h4 className="font-semibold mb-3 text-foreground/80">Ingredients & Allergens</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-accent/10 text-accent-foreground text-sm rounded-full border border-accent/20"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
