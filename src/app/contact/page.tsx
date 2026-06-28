"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    setStatus("submitting");

    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-accent-green font-bold block mb-3">
            Visit & Connect
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-6">
            We'd Love to Meet You
          </h1>
          <div className="h-1 w-24 bg-accent-green mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-light">
            Have questions about catering, booking our workspace for events, or just want to chat coffee? Send us a message or pop in.
          </p>
        </div>

        {/* 2. Main Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          
          {/* Info Details Column - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
              Café Information
            </h2>
            <div className="h-0.5 w-16 bg-accent-caramel rounded-full" />

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4 items-start p-4 bg-card-bg border border-card-border rounded-2xl shadow-sm">
                <div className="h-10 w-10 bg-accent-green/10 text-accent-green rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm mb-1">Our Location</h4>
                  <p className="text-xs sm:text-sm text-text-secondary font-light leading-relaxed">
                    120 Barista Boulevard, Coffee District, CA 90210
                  </p>
                </div>
              </div>

              {/* Contact numbers */}
              <div className="flex gap-4 items-start p-4 bg-card-bg border border-card-border rounded-2xl shadow-sm">
                <div className="h-10 w-10 bg-accent-green/10 text-accent-green rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm mb-1">Call / Email</h4>
                  <p className="text-xs sm:text-sm text-text-secondary font-light">
                    +1 (555) 321-2633
                  </p>
                  <p className="text-xs sm:text-sm text-text-secondary font-light mt-0.5">
                    hello@beanandleaf.com
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-4 items-start p-4 bg-card-bg border border-card-border rounded-2xl shadow-sm">
                <div className="h-10 w-10 bg-accent-green/10 text-accent-green rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm mb-1">Opening Hours</h4>
                  <div className="text-xs sm:text-sm text-text-secondary font-light space-y-1">
                    <div className="flex justify-between gap-8">
                      <span>Monday - Friday:</span>
                      <span className="font-semibold">7:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Saturday - Sunday:</span>
                      <span className="font-semibold">8:00 AM - 8:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column - 7 cols */}
          <div className="lg:col-span-7 bg-card-bg border border-card-border p-6 sm:p-10 rounded-3xl shadow-sm">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-2">
              Send a Message
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary font-light mb-8">
              We try to respond to all inquiries within 2 hours.
            </p>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center flex flex-col items-center gap-4"
                >
                  <div className="h-16 w-16 bg-accent-green/10 text-accent-green rounded-full flex items-center justify-center mb-2 animate-bounce">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary">Message Received!</h3>
                  <p className="text-sm text-text-secondary font-light max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. We have brewed your message and our team will get back to you shortly. Grab a cup and sit tight!
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2.5 bg-primary hover:bg-primary-dark text-background text-sm font-semibold rounded-xl transition duration-300"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Error Notice */}
                    {status === "error" && (
                      <div className="p-4 bg-red-500/10 text-red-700 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-red-500/20">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-xs font-bold text-primary uppercase tracking-wider">
                          Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex"
                          className="px-4 py-3 bg-background border border-card-border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-accent-green focus:border-accent-green text-foreground placeholder-text-secondary/40"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs font-bold text-primary uppercase tracking-wider">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="e.g. alex@gmail.com"
                          className="px-4 py-3 bg-background border border-card-border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-accent-green focus:border-accent-green text-foreground placeholder-text-secondary/40"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="text-xs font-bold text-primary uppercase tracking-wider">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        placeholder="e.g. Catering Request, Feedback"
                        className="px-4 py-3 bg-background border border-card-border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-accent-green focus:border-accent-green text-foreground placeholder-text-secondary/40"
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs font-bold text-primary uppercase tracking-wider">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Tell us what you'd like to share..."
                        className="px-4 py-3 bg-background border border-card-border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-accent-green focus:border-accent-green text-foreground placeholder-text-secondary/40 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-4 bg-accent-green hover:bg-accent-green-dark disabled:bg-accent-green/50 text-background font-semibold text-sm rounded-xl transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                    >
                      {status === "submitting" ? (
                        <>Brewing Message...</>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. Getting here directions & visual map */}
        <section className="bg-primary-soft/30 border border-card-border rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-green">
              Directions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-2">
              Getting to Bean & Leaf
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
            <div>
              <h4 className="font-bold text-primary text-base mb-2">🚗 Driving & Parking</h4>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light">
                Convenient street parking is available along Barista Boulevard. A free public parking structure is located just behind the cafe on 4th Street.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary text-base mb-2">🚊 Public Transport</h4>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light">
                Take the Red Line subway to 'Coffee District Center' Station. Walk 2 blocks East and you will see our green and brown striped awnings.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary text-base mb-2">🚲 Cycling</h4>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light">
                We have dedicated bike racks installed right in front of our patio doors. Feel free to ask baristas for a pump if you run flat.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
