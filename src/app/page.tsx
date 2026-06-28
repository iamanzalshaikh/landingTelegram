"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, ShieldCheck, Heart, Sparkles, Star, ArrowRight, ArrowDown } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=80"
            alt="Warm Cozy Café Coffee Cup Backdrop"
            fill
            priority
            className="object-cover brightness-[0.4]"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-green/20 backdrop-blur-md border border-accent-green/30 text-accent-green-dark dark:text-accent-green-light text-xs font-semibold mb-6 uppercase tracking-wider"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Voted Best Local Coffee Shop 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Your Daily Ritual, <br />
            <span className="text-accent-caramel">Elevated.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xl mx-auto text-lg sm:text-xl font-light text-background/95 mb-10 leading-relaxed"
          >
            Crafting premium organic coffee, hand-baked breakfast, and organic lunches in a warm, welcoming space.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto px-8 py-4 bg-accent-green hover:bg-accent-green-dark text-background font-medium rounded-xl transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              Explore Our Menu
              <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm text-white font-medium rounded-xl transition duration-300 flex items-center justify-center"
            >
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight * 0.8,
                behavior: "smooth",
              });
            }}
          >
            <span className="text-xs tracking-widest uppercase">Scroll Down</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* 2. CORE VALUES / INTRO SECTION */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
              Why Bean & Leaf?
            </h2>
            <div className="h-1 w-20 bg-accent-green mx-auto mb-6 rounded-full" />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-light">
              We believe a café should be more than just a place to buy coffee. It's a sanctuary, a meeting ground, and a starter pack for your daily achievements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: 100% Organic */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-card-bg border border-card-border p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="h-12 w-12 bg-accent-green/10 rounded-xl flex items-center justify-center text-accent-green mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary mb-3">100% Organic Coffee</h3>
              <p className="text-sm text-text-secondary leading-relaxed font-light">
                Every bean is single-origin, organically grown, and ethically sourced. We roast them locally to perfection.
              </p>
            </motion.div>

            {/* Card 2: Handcrafted pasties */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-card-bg border border-card-border p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="h-12 w-12 bg-accent-caramel/10 rounded-xl flex items-center justify-center text-accent-caramel mb-6">
                <Coffee className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary mb-3">Artisanal Bakery</h3>
              <p className="text-sm text-text-secondary leading-relaxed font-light">
                Our bakers roll out fresh croissants, muffins, and organic breads at 4:00 AM every morning. Never frozen, always fresh.
              </p>
            </motion.div>

            {/* Card 3: Welcoming Atmosphere */}
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-card-bg border border-card-border p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary mb-3">Community First</h3>
              <p className="text-sm text-text-secondary leading-relaxed font-light">
                Featuring cozy workspaces, fast Wi-Fi, and comfortable nooks designed for workers, students, and families.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR PRODUCTS / SHOWCASE */}
      <section className="py-24 bg-primary-soft/40 border-y border-card-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent-green font-bold block mb-2">
                Freshly Prepared
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary">
                Popular Offerings
              </h2>
            </div>
            <Link
              href="/menu"
              className="flex items-center gap-1 text-sm font-semibold text-accent-green hover:text-accent-green-dark transition group shrink-0"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Item 1 */}
            <motion.div whileHover={{ y: -4 }} className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-151097252790b-af4f982c78a2?auto=format&fit=crop&w=600&q=80"
                  alt="Flat White Espresso"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent-caramel text-accent-caramel" />
                  4.9
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs text-accent-green font-semibold uppercase tracking-wider block mb-1">Drinks</span>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">Single-Origin Cappuccino</h3>
                <p className="text-xs text-text-secondary leading-relaxed font-light mb-4">
                  Ethically sourced beans, steamed organic milk, velvety foam.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">$4.75</span>
                  <Link href="/menu" className="text-xs font-semibold text-accent-green hover:underline">
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Item 2 */}
            <motion.div whileHover={{ y: -4 }} className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
                  alt="Almond Croissant"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent-caramel text-accent-caramel" />
                  4.8
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs text-accent-caramel font-semibold uppercase tracking-wider block mb-1">Bakery</span>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">Artisanal Almond Croissant</h3>
                <p className="text-xs text-text-secondary leading-relaxed font-light mb-4">
                  Buttery, flaky, filled with rich frangipane, topped with sliced almonds.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">$5.25</span>
                  <Link href="/menu" className="text-xs font-semibold text-accent-green hover:underline">
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Item 3 */}
            <motion.div whileHover={{ y: -4 }} className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80"
                  alt="Avocado Sourdough Toast"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent-caramel text-accent-caramel" />
                  4.9
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs text-accent-green font-semibold uppercase tracking-wider block mb-1">Breakfast</span>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">Avocado Sourdough Toast</h3>
                <p className="text-xs text-text-secondary leading-relaxed font-light mb-4">
                  Smashed organic avocado, cherry tomatoes, chili flakes, toasted seeds.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">$11.50</span>
                  <Link href="/menu" className="text-xs font-semibold text-accent-green hover:underline">
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Item 4 */}
            <motion.div whileHover={{ y: -4 }} className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
                  alt="Matcha Latte"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent-caramel text-accent-caramel" />
                  4.7
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs text-accent-green font-semibold uppercase tracking-wider block mb-1">Drinks</span>
                <h3 className="font-serif text-lg font-bold text-primary mb-1">Organic Matcha Latte</h3>
                <p className="text-xs text-text-secondary leading-relaxed font-light mb-4">
                  Premium ceremonial grade Japanese matcha, honey, oat milk.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">$5.50</span>
                  <Link href="/menu" className="text-xs font-semibold text-accent-green hover:underline">
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. COZY QUOTE / BANNER */}
      <section className="py-24 bg-card-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent-green rounded-3xl p-8 sm:p-16 text-background relative overflow-hidden shadow-lg">
            {/* Wavy vector bg overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl">
              <span className="text-xs uppercase font-bold tracking-widest text-accent-caramel block mb-4">
                Our Invitation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-6 leading-tight">
                "The smell of fresh coffee is a reminder that we have another chance to create something beautiful."
              </h2>
              <p className="text-sm sm:text-base text-background/80 font-light max-w-xl leading-relaxed mb-8">
                Drop by today for your morning boost, a quiet afternoon study session, or a relaxing weekend brunch with the family.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-background text-accent-green font-semibold text-sm rounded-xl hover:bg-primary-soft transition duration-300"
                >
                  Find Our Location
                </Link>
                <Link
                  href="/about"
                  className="px-6 py-3 border border-background/25 hover:border-background/50 hover:bg-white/5 text-background font-semibold text-sm rounded-xl transition duration-300"
                >
                  Read Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
