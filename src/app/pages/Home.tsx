import { Link } from "react-router";
import { Button } from "../components/Button";
import { ProductCard } from "../components/ProductCard";
import { Star, Heart, Coffee } from "lucide-react";
import { motion } from "motion/react";
import { Hero3D } from "../components/Hero3D";
import { TiltCard } from "../components/TiltCard";
import { Loader } from "../components/Loader";
import { Heart3D, Coffee3D, Star3D } from "../components/ThreeIcons";

const featuredItems = [
  {
    id: "1",
    name: "Strawberry Dream Cake",
    price: 350,
    description: "Fluffy vanilla cake with fresh strawberry cream",
    image:
      "https://images.unsplash.com/photo-1600383708782-42a91f5ac449?w=800&q=80",
    category: "Desserts",
  },
  {
    id: "2",
    name: "Matcha Cloud Latte",
    price: 240,
    description: "Premium matcha with silky milk foam",
    image:
      "https://images.unsplash.com/photo-1708572727896-117b5ea25a86?w=800&q=80",
    category: "Beverages",
  },
  {
    id: "3",
    name: "Pink Velvet Cupcake",
    price: 180,
    description: "Adorable cupcake with cream cheese frosting",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&q=80",
    category: "Desserts",
  },
];

const testimonials = [
  {
    name: "Sakura M.",
    rating: 5,
    text: "The most adorable café I've ever been to! The desserts are not only beautiful but absolutely delicious.",
    avatar: "🌸",
  },
  {
    name: "Emma L.",
    rating: 5,
    text: "Their matcha latte is perfection! The atmosphere is so cozy and peaceful. My new favorite spot!",
    avatar: "✨",
  },
  {
    name: "Yuki K.",
    rating: 5,
    text: "Everything here feels like a warm hug. The staff is wonderful and the treats are heavenly!",
    avatar: "🎀",
  },
];

export function Home() {
  return (
    <div className="w-full">
      <Loader />
      {/* Hero Section */}
      <Hero3D />

      {/* Featured Menu Preview */}
      <section className="py-20 container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl md:text-5xl font-['Pacifico'] mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent pb-2 leading-relaxed">
            Our Popular Treats
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handcrafted with love, served with a smile
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, staggerChildren: 0.1 }}
        >
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            >
              <TiltCard>
                <ProductCard {...item} />
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <Link to="/menu">
            <Button variant="outline" size="lg">
              See Full Menu
            </Button>
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-['Pacifico'] mb-4 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent pb-2 leading-relaxed">
              Why We're Special
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center p-8 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-500">
                  <Heart3D />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Made with Love</h3>
              <p className="text-muted-foreground">
                Every item is carefully crafted with premium ingredients and
                lots of care
              </p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-500">
                  <Coffee3D />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Cozy Atmosphere</h3>
              <p className="text-muted-foreground">
                A peaceful space where you can relax and enjoy your favorite
                treats
              </p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-secondary/20 rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-500">
                  <Star3D />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Kawaii Experience</h3>
              <p className="text-muted-foreground">
                Adorable presentation and Instagram-worthy moments at every
                corner
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl md:text-5xl font-['Pacifico'] mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent pb-2 leading-relaxed">
            What Our Guests Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Sweet words from sweet people
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-card p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl mr-3">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground italic">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20">
        <motion.div 
          className="container mx-auto px-4 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-['Pacifico'] mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent pb-2 leading-relaxed">
            Ready to Experience the Sweetness?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Visit us today and discover why everyone loves Kawaii Café
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <Button size="lg">Order Now</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
