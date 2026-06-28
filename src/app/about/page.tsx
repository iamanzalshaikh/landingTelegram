"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sun, Coffee, Users, Star, Award } from "lucide-react";

const values = [
  {
    icon: Coffee,
    title: "Artisanal Sourcing",
    description:
      "We source 100% of our coffee beans from small-holder organic family farms. We pay above Fair Trade prices to ensure growers thrive.",
  },
  {
    icon: Heart,
    title: "Handcrafted Integrity",
    description:
      "Nothing is mass-produced. Every pastry is rolled by hand, every syrup is made from organic cane sugar, and every shot is pulled with care.",
  },
  {
    icon: Users,
    title: "Inclusive Spaces",
    description:
      "A cafe should welcome everyone. We maintain comfortable nooks, high-speed Wi-Fi, accessible seating, and kid-friendly play zones.",
  },
];

const milestones = [
  {
    year: "2018",
    title: "The Seed is Sown",
    description: "Founded in a small vintage garage with just an espresso machine and a dream to serve organic coffee.",
  },
  {
    year: "2020",
    title: "A Growing Family",
    description: "Expanded our kitchen to serve freshly baked sourdough and pastries, welcoming our first head baker.",
  },
  {
    year: "2023",
    title: "Roaster of the Year",
    description: "Awarded 'Best Local Roaster' and launched our sustainable, zero-waste composting initiative.",
  },
  {
    year: "2026",
    title: "Two Branches & Beyond",
    description: "Opened our second location in the historic Coffee District, keeping the same local cozy spirit.",
  },
];

export default function About() {
  return (
    <div className="py-16 md:py-24 bg-background">
      {/* 1. Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs uppercase tracking-widest text-accent-green font-bold block mb-3">
            Our Journey
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-6">
            Passion In Every Cup
          </h1>
          <div className="h-1 w-24 bg-accent-green mx-auto rounded-full mb-6" />
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-text-secondary font-light leading-relaxed">
            Founded with a commitment to clean ingredients, exceptional roasts, and true hospitality. Here is the story of how we grew from a tiny workspace into a community hub.
          </p>
        </motion.div>
      </div>

      {/* 2. Story Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[350px] sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-lg"
          >
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
              alt="Artisanal Cafe Interior"
              fill
              className="object-cover"
            />
            {/* Soft decorative badge */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-card-border flex items-center gap-3">
              <div className="h-10 w-10 bg-accent-caramel/10 rounded-lg flex items-center justify-center text-accent-caramel">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-text-secondary">Established</div>
                <div className="text-sm font-bold text-primary">Since 2018</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
              It Started With A Single Bean...
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              In 2018, we set up shop with one goal: to create a space where coffee is roasted with scientific precision but served with old-fashioned warmth. We searched worldwide to find organic farms whose owners care as much about the soil as we do about the final espresso shot.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              Over the years, we started baking croissants and roasting in-house. Our menu grew, and so did our café, but our beliefs remained identical. We source organic, local milk, support composting programs, and ensure that every customer leaves with a smile and a warm heart.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-4 border-t border-card-border/80 pt-6">
              <div>
                <div className="text-3xl font-bold text-accent-green font-serif">100%</div>
                <div className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">
                  Organic Arabica Beans
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-green font-serif">15k+</div>
                <div className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">
                  Happy Neighbors Served
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. Core Values Grid */}
      <div className="bg-primary-soft/30 border-y border-card-border/40 py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-green">
              What Drives Us
            </span>
            <h2 className="font-serif text-3xl font-bold text-primary mt-2">
              Our Beliefs & Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="bg-card-bg border border-card-border p-8 rounded-2xl shadow-sm"
                >
                  <div className="h-11 w-11 bg-accent-green/10 text-accent-green rounded-xl flex items-center justify-center mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-light">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Interactive Timeline */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-green">
            Milestones
          </span>
          <h2 className="font-serif text-3xl font-bold text-primary mt-2">
            Timeline of Our Growth
          </h2>
        </div>

        <div className="relative border-l border-card-border ml-4 sm:ml-32 py-2">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative mb-12 last:mb-0 pl-8 sm:pl-12"
            >
              {/* Year label on the left for sm and above */}
              <div className="absolute top-0.5 left-[-4.5rem] hidden sm:block text-right">
                <span className="font-serif text-xl font-black text-accent-green">
                  {milestone.year}
                </span>
              </div>

              {/* Marker Dot */}
              <div className="absolute top-1.5 left-[-5px] h-3.5 w-3.5 rounded-full border-2 border-accent-green bg-background" />

              {/* Small year badge for mobile */}
              <div className="sm:hidden inline-block text-xs font-bold text-accent-green bg-accent-green-light px-2.5 py-0.5 rounded-full mb-2">
                {milestone.year}
              </div>

              <h3 className="font-serif text-xl font-bold text-primary mb-2">
                {milestone.title}
              </h3>
              <p className="text-sm text-text-secondary font-light leading-relaxed max-w-xl">
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 5. Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-green">
            Friendly Faces
          </span>
          <h2 className="font-serif text-3xl font-bold text-primary mt-2">
            Meet the Craftspeople
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Barista 1 */}
          <motion.div whileHover={{ y: -4 }} className="group text-center">
            <div className="relative h-72 w-full rounded-2xl overflow-hidden shadow-sm mb-4">
              <Image
                src="https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&w=500&q=80"
                alt="Head Barista Lucas"
                fill
                className="object-cover group-hover:scale-103 transition duration-500"
              />
            </div>
            <h3 className="font-serif text-lg font-bold text-primary">Lucas Bennett</h3>
            <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold mt-1">
              Co-Founder & Head Roaster
            </p>
          </motion.div>

          {/* Barista 2 */}
          <motion.div whileHover={{ y: -4 }} className="group text-center">
            <div className="relative h-72 w-full rounded-2xl overflow-hidden shadow-sm mb-4">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"
                alt="Head Baker Clara"
                fill
                className="object-cover group-hover:scale-103 transition duration-500"
              />
            </div>
            <h3 className="font-serif text-lg font-bold text-primary">Clara Vance</h3>
            <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold mt-1">
              Head Pastry Chef
            </p>
          </motion.div>

          {/* Barista 3 */}
          <motion.div whileHover={{ y: -4 }} className="group text-center">
            <div className="relative h-72 w-full rounded-2xl overflow-hidden shadow-sm mb-4">
              <Image
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80"
                alt="Lead Barista Mia"
                fill
                className="object-cover group-hover:scale-103 transition duration-500"
              />
            </div>
            <h3 className="font-serif text-lg font-bold text-primary">Mia Takahashi</h3>
            <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold mt-1">
              Lead Latte Artist
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
