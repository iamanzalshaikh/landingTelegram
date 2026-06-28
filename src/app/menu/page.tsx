"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Leaf, Milk, Sparkles, Heart } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: "breakfast" | "lunch" | "drinks-desserts";
  tags: string[];
  rating: number;
  image: string;
}

const menuItems: MenuItem[] = [
  // Breakfast
  {
    id: "b1",
    name: "Avocado Sourdough Toast",
    price: "$11.50",
    description: "Smashed organic avocado, heirloom cherry tomatoes, chili flakes, and toasted hemp seeds on house sourdough.",
    category: "breakfast",
    tags: ["Vegan", "Best Seller"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "b2",
    name: "Brioche French Toast",
    price: "$12.25",
    description: "Fluffy thick brioche soaked in vanilla custard, topped with organic maple syrup, fresh berries, and whipped mascarpone.",
    category: "breakfast",
    tags: ["Vegetarian"],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "b3",
    name: "Smoked Salmon Bagel",
    price: "$13.75",
    description: "Toasted everything bagel with wild-caught smoked salmon, organic cream cheese, capers, dill, and pickled red onions.",
    category: "breakfast",
    tags: ["High Protein"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541276800627-2c97486f03f7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "b4",
    name: "Organic Acai Bowl",
    price: "$9.50",
    description: "Pure acai blended with banana, topped with house almond granola, chia seeds, fresh strawberries, and raw honey.",
    category: "breakfast",
    tags: ["Gluten-Free", "Vegetarian"],
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=500&q=80",
  },
  // Lunch
  {
    id: "l1",
    name: "Pesto Chicken Panini",
    price: "$14.00",
    description: "Grilled organic chicken, house-made basil pesto, fresh mozzarella, and heirloom tomatoes pressed on sourdough.",
    category: "lunch",
    tags: ["Best Seller"],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "l2",
    name: "Harvest Grain Salad",
    price: "$13.50",
    description: "Warm organic quinoa, roasted sweet potatoes, massage kale, toasted pumpkin seeds, avocado, and maple tahini dressing.",
    category: "lunch",
    tags: ["Vegan", "Gluten-Free"],
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "l3",
    name: "Roasted Tomato Soup & Melt",
    price: "$12.75",
    description: "A cup of creamy slow-roasted tomato-basil soup paired with a sourdough triple-cheese (cheddar, provolone, gruyere) melt.",
    category: "lunch",
    tags: ["Vegetarian", "Cozy Favorite"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547592165-e1d17f8e05cc?auto=format&fit=crop&w=500&q=80",
  },
  // Drinks & Desserts
  {
    id: "d1",
    name: "Cappuccino",
    price: "$4.75",
    description: "Perfect double shot of our house roast, stretched organic milk, and a velvety microfoam top, dusted with cocoa.",
    category: "drinks-desserts",
    tags: ["Coffee", "Organic"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-151097252790b-af4f982c78a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "d2",
    name: "Organic Matcha Latte",
    price: "$5.50",
    description: "Premium ceremonial-grade Japanese matcha, lightly sweetened with honey, steamed with oat milk.",
    category: "drinks-desserts",
    tags: ["Matcha", "Best Seller"],
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "d3",
    name: "Salted Caramel Cold Brew",
    price: "$5.25",
    description: "18-hour cold brew infused with organic caramel, topped with a dense house salted cream cold foam.",
    category: "drinks-desserts",
    tags: ["Cold Brew", "Sweet"],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "d4",
    name: "Pistachio Croissant",
    price: "$5.50",
    description: "Twice-baked butter croissant loaded with roasted pistachio paste and white chocolate, finished with chopped pistachios.",
    category: "drinks-desserts",
    tags: ["Bakery", "Indulgent"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "d5",
    name: "Warm Chocolate Skillet Cookie",
    price: "$8.00",
    description: "Baked-to-order organic dark chocolate cookie served warm, topped with vanilla bean gelato and espresso fudge sauce.",
    category: "drinks-desserts",
    tags: ["Dessert", "To Share"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=500&q=80",
  },
];

const categories = [
  { id: "all", name: "All Items" },
  { id: "breakfast", name: "Breakfast" },
  { id: "lunch", name: "Lunch" },
  { id: "drinks-desserts", name: "Drinks & Sweets" },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems = menuItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-accent-green font-bold block mb-3">
            Handcrafted Menu
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-6">
            Fresh Ingredients, Bold Flavors
          </h1>
          <div className="h-1 w-24 bg-accent-green mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-light">
            Every dish is prepared using fresh local ingredients. Gluten-free, vegan, and dairy-free options are gladly prepared to make your meal perfect.
          </p>
        </div>

        {/* 2. Category Tabs */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="inline-flex flex-wrap justify-center bg-primary-soft/50 border border-card-border p-1.5 rounded-2xl gap-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition focus:outline-none cursor-pointer ${
                    isActive ? "text-background" : "text-text-secondary hover:text-primary"
                  }`}
                >
                  <span className="relative z-10">{cat.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeMenuCategory"
                      className="absolute inset-0 bg-primary rounded-xl"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300"
              >
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden bg-primary-soft">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-accent-caramel text-accent-caramel" />
                    {item.rating}
                  </div>
                  {/* Badges */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-primary/90 text-background px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between h-[180px]">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent-green transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="text-base font-bold text-primary shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-card-border/80 pt-4 mt-auto">
                    <span className="text-[10px] text-text-secondary/70 uppercase tracking-widest font-semibold flex items-center gap-1">
                      {item.category === "breakfast" ? (
                        <>🍳 Breakfast</>
                      ) : item.category === "lunch" ? (
                        <>🥗 Lunch</>
                      ) : (
                        <>☕ Drinks & Sweets</>
                      )}
                    </span>
                    <button className="text-xs font-bold text-accent-green hover:text-accent-green-dark hover:underline transition">
                      Order Online
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 4. Brewing Showcase section at bottom */}
        <section className="bg-primary-soft/30 border border-card-border rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
          <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80"
              alt="Pour Over Brewing Method"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2 flex flex-col gap-5">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-green">
              Brewing Science
            </span>
            <h2 className="font-serif text-3xl font-bold text-primary">
              Crafted To The Golden Ratio
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              We roast our signature beans in small batches twice a week. When brewing, our baristas calibrate flow rate, water chemistry, temperature (exactly 202°F), and grind size to ensure extraction that highlights fruit, floral, and chocolate undertones.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex gap-3">
                <div className="h-6 w-6 bg-accent-green/10 text-accent-green rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="h-3 w-3 fill-accent-green text-accent-green" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">V60 Pour Over</h4>
                  <p className="text-xs text-text-secondary font-light">A clean, bright extraction displaying floral acidity.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-6 w-6 bg-accent-green/10 text-accent-green rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="h-3 w-3 fill-accent-green text-accent-green" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">Signature Cold Brew</h4>
                  <p className="text-xs text-text-secondary font-light">Steeped cold for 18 hours, resulting in low acidity and natural cocoa notes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
