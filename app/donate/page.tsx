'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '@/components/ui/Hero';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Shirt, Book, Laptop, Apple, Car, Hop as Home, Heart, Clock, MapPin, CircleCheck as CheckCircle, ArrowRight, Package } from 'lucide-react';

const donationCategories = [
  {
    id: 'clothing',
    icon: Shirt,
    title: 'Clothing & Accessories',
    description: 'Help families stay warm and dress with dignity',
    items: ['Coats & Jackets', 'Shoes & Boots', 'Professional Attire', 'Children\'s Clothing', 'Accessories'],
    color: 'from-blue-400 to-cyan-400',
    impact: 'Each clothing item can serve a family for 2+ years'
  },
  {
    id: 'books',
    icon: Book,
    title: 'Books & Education',
    description: 'Support learning and educational development',
    items: ['Textbooks', 'Children\'s Books', 'Educational Materials', 'Art Supplies', 'School Equipment'],
    color: 'from-green-400 to-emerald-400',
    impact: 'Books can improve literacy rates by 40% in communities'
  },
  {
    id: 'technology',
    icon: Laptop,
    title: 'Technology & Electronics',
    description: 'Bridge the digital divide with devices',
    items: ['Laptops & Tablets', 'Smartphones', 'Educational Software', 'Internet Equipment', 'Gaming Consoles'],
    color: 'from-purple-400 to-indigo-400',
    impact: 'Tech donations help 95% of students improve grades'
  },
  {
    id: 'food',
    icon: Apple,
    title: 'Food & Nutrition',
    description: 'Provide nutritious meals for families',
    items: ['Non-perishable Foods', 'Baby Formula', 'Dietary Supplements', 'Kitchen Equipment', 'Meal Kits'],
    color: 'from-orange-400 to-red-400',
    impact: 'Food donations can feed a family for up to 1 week'
  },
  {
    id: 'household',
    icon: Home,
    title: 'Household Items',
    description: 'Essential items for comfortable living',
    items: ['Furniture', 'Bedding', 'Kitchen Appliances', 'Cleaning Supplies', 'Home Decor'],
    color: 'from-amber-400 to-yellow-400',
    impact: 'Household items help families establish stable homes'
  },
  {
    id: 'transportation',
    icon: Car,
    title: 'Transportation',
    description: 'Help people get to work and essential services',
    items: ['Bicycles', 'Car Seats', 'Public Transit Cards', 'Vehicle Repairs', 'Gas Cards'],
    color: 'from-pink-400 to-rose-400',
    impact: 'Transportation assistance increases employment by 60%'
  }
];

const donationProcess = [
  {
    icon: Package,
    title: 'Select Items',
    description: 'Choose what you\'d like to donate from our needed categories'
  },
  {
    icon: Clock,
    title: 'Schedule Pickup',
    description: 'Pick a convenient time for pickup or drop-off location'
  },
  {
    icon: MapPin,
    title: 'We Handle Delivery',
    description: 'We ensure your donations reach the right communities'
  },
  {
    icon: CheckCircle,
    title: 'Track Impact',
    description: 'Get updates on how your donations are making a difference'
  }
];

export default function Donate() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [donationStep, setDonationStep] = useState(1);

  const selectedCategoryData = donationCategories.find(cat => cat.id === selectedCategory);

  return (
    <>
      <Hero
        subtitle="Make a Difference"
        title="Donate with Purpose"
        description="Transform lives in your community by donating items you no longer need. Every donation creates a ripple of positive change."
        primaryButton={{
          text: 'Start Donating Now',
          href: '#categories'
        }}
        secondaryButton={{
          text: 'Learn About Impact',
          href: '/impact'
        }}
      />

      {/* How It Works */}
      <Section id="how-it-works" background="glass">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            How <span className="gradient-text">Donation Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process makes giving back simple, transparent, and deeply rewarding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {donationProcess.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title} delay={index * 0.1} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center relative">
                  <Icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center">
                    <span className="text-slate-900 font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-poppins">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Donation Categories */}
      <Section id="categories">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Donation Categories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose a category to see specific items needed and their impact on communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {donationCategories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <motion.div
                key={category.id}
                className="relative cursor-pointer"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedCategory(isSelected ? null : category.id)}
              >
                <Card 
                  delay={index * 0.1} 
                  className={`space-y-4 transition-all duration-300 ${
                    isSelected ? 'ring-2 ring-purple-500 bg-purple-50/50' : ''
                  }`}
                >
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins text-center">{category.title}</h3>
                  <p className="text-gray-600 text-center">{category.description}</p>
                  <div className="text-center">
                    <p className="text-sm text-purple-600 font-semibold">{category.impact}</p>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-purple-600 hover:text-purple-700 font-semibold">
                    <span>Select Category</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Category Details */}
        <AnimatePresence>
          {selectedCategoryData && (
            <motion.div
              className="mt-16"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${selectedCategoryData.color} rounded-2xl flex items-center justify-center`}>
                    <selectedCategoryData.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold font-poppins mb-2">{selectedCategoryData.title}</h3>
                  <p className="text-gray-300 text-lg">{selectedCategoryData.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold font-poppins mb-4">Items Needed</h4>
                    <ul className="space-y-2">
                      {selectedCategoryData.items.map((item, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-400" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-card p-6 space-y-4">
                    <h4 className="text-xl font-bold font-poppins">Ready to Donate?</h4>
                    <p className="text-gray-600">Start your donation process for {selectedCategoryData.title.toLowerCase()}.</p>
                    <div className="space-y-3">
                      <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
                        Schedule Pickup
                      </button>
                      <button className="w-full glass-button px-6 py-3 rounded-xl font-semibold text-gray-700 hover:text-gray-900">
                        Find Drop-off Location
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-purple-600 font-semibold text-lg">{selectedCategoryData.impact}</p>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>

      {/* Impact Preview */}
      <Section background="gradient">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Your <span className="gradient-text">Impact Preview</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See the potential impact of your donations on communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-poppins">Direct Impact</h3>
            <p className="text-gray-600">Your donations go directly to families and individuals who need them most.</p>
          </Card>

          <Card delay={0.2} className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-poppins">Verified Recipients</h3>
            <p className="text-gray-600">All recipients are verified by our partner organizations to ensure authentic need.</p>
          </Card>

          <Card delay={0.4} className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-poppins">Local Communities</h3>
            <p className="text-gray-600">Priority is given to communities within 50 miles of your donation location.</p>
          </Card>
        </div>
      </Section>

      {/* Emergency Needs */}
      <Section>
        <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins">
              <span className="gradient-text">Urgent Needs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These communities need immediate assistance. Your donation can make an urgent difference.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/60 backdrop-blur-xl border border-red-200 rounded-xl p-4 shadow-lg">
                <h4 className="font-bold text-lg mb-2">Winter Coats</h4>
                <p className="text-red-600 font-semibold">500 needed</p>
                <p className="text-sm text-gray-600">For homeless shelter residents</p>
              </div>
              <div className="bg-white/60 backdrop-blur-xl border border-red-200 rounded-xl p-4 shadow-lg">
                <h4 className="font-bold text-lg mb-2">School Laptops</h4>
                <p className="text-red-600 font-semibold">200 needed</p>
                <p className="text-sm text-gray-600">For remote learning students</p>
              </div>
              <div className="bg-white/60 backdrop-blur-xl border border-red-200 rounded-xl p-4 shadow-lg">
                <h4 className="font-bold text-lg mb-2">Baby Formula</h4>
                <p className="text-red-600 font-semibold">1,000 cans needed</p>
                <p className="text-sm text-gray-600">For new mothers in need</p>
              </div>
            </div>
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 rounded-2xl font-bold text-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Donate to Urgent Needs
            </motion.button>
          </div>
        </Card>
      </Section>
    </>
  );
}