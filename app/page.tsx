'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/ui/Hero';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Link from 'next/link';
import { 
  Heart, 
  Users, 
  Gift, 
  Star, 
  ArrowRight, 
  Shirt, 
  Book, 
  Laptop, 
  Apple,
  MapPin,
  TrendingUp,
  Award,
  Mail
} from 'lucide-react';

const donationCategories = [
  {
    icon: Shirt,
    title: 'Clothing',
    description: 'Help families stay warm with donated clothes and accessories.',
    count: '2,400+ items donated',
    color: 'from-blue-400 to-cyan-400'
  },
  {
    icon: Book,
    title: 'Books',
    description: 'Support education with textbooks and learning materials.',
    count: '1,800+ books donated',
    color: 'from-green-400 to-emerald-400'
  },
  {
    icon: Laptop,
    title: 'Technology',
    description: 'Bridge the digital divide with computers and devices.',
    count: '320+ devices donated',
    color: 'from-purple-400 to-indigo-400'
  },
  {
    icon: Apple,
    title: 'Food',
    description: 'Provide nutritious meals for families in need.',
    count: '5,600+ meals provided',
    color: 'from-orange-400 to-red-400'
  }
];

const successStories = [
  {
    name: 'Maria Rodriguez',
    location: 'San Francisco, CA',
    story: 'Thanks to donated laptops, I was able to complete my computer science degree and now work as a software engineer.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Technology'
  },
  {
    name: 'James Chen',
    location: 'Oakland, CA',
    story: 'The donated books helped my daughter excel in school. She\'s now reading at grade level and loves learning.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Education'
  },
  {
    name: 'Sarah Johnson',
    location: 'Berkeley, CA',
    story: 'Winter clothes donations kept my family warm during tough times. Your generosity gave us hope.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Clothing'
  }
];

const impactStats = [
  { number: '50,000+', label: 'Lives Impacted', icon: Users },
  { number: '12,000+', label: 'Items Donated', icon: Gift },
  { number: '150+', label: 'Communities Helped', icon: MapPin },
  { number: '98%', label: 'Satisfaction Rate', icon: Star }
];

const featuredCommunities = [
  {
    name: 'Bay Area Youth Center',
    location: 'San Francisco, CA',
    description: 'Providing technology and educational resources to underserved youth.',
    image: 'https://images.pexels.com/photos/8613311/pexels-photo-8613311.jpeg?auto=compress&cs=tinysrgb&w=600',
    impact: '500+ students helped'
  },
  {
    name: 'Golden Gate Food Bank',
    location: 'Oakland, CA',
    description: 'Fighting hunger with fresh food donations and meal programs.',
    image: 'https://images.pexels.com/photos/6995251/pexels-photo-6995251.jpeg?auto=compress&cs=tinysrgb&w=600',
    impact: '2,000+ families fed monthly'
  },
  {
    name: 'Homeless Veterans Support',
    location: 'San Jose, CA',
    description: 'Supporting veterans with clothing, technology, and essential supplies.',
    image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=600',
    impact: '300+ veterans assisted'
  }
];

const testimonials = [
  {
    name: 'Dr. Emily Watson',
    role: 'Community Director',
    organization: 'SF Youth Center',
    content: 'DonateFlow has transformed how we connect with donors. The platform makes it incredibly easy for people to contribute meaningfully to our community.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Michael Torres',
    role: 'Program Manager',
    organization: 'Oakland Food Bank',
    content: 'Thanks to DonateFlow, we\'ve seen a 300% increase in donations. The impact tracking features help us show donors exactly how their contributions help.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Linda Chen',
    role: 'Volunteer Coordinator',
    organization: 'Berkeley Community Center',
    content: 'The platform\'s transparency and ease of use has made our donation drives much more successful. Donors can see exactly where their items go.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const partners = [
  'United Way', 'Red Cross', 'Salvation Army', 'Goodwill', 
  'Habitat for Humanity', 'Boys & Girls Clubs'
];

export default function Home() {
  return (
    <>
      <Hero
        subtitle="Transform Communities"
        title="Give Back, Build Up"
        description="Join thousands of donors making a real difference. Donate items you no longer need and directly impact communities across the country."
        primaryButton={{
          text: 'Start Donating Today',
          href: '/donate'
        }}
        secondaryButton={{
          text: 'See Our Impact',
          href: '/impact'
        }}
      />

      {/* How Donations Work */}
      <Section id="how-it-works" background="glass" className="my-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            How <span className="gradient-text">Donations Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process makes giving back simple, transparent, and impactful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Choose Items',
              description: 'Select items you want to donate from our categories: clothes, books, tech, or food.',
              icon: Gift
            },
            {
              step: '02',
              title: 'Schedule Pickup',
              description: 'We arrange convenient pickup times or direct you to nearby drop-off locations.',
              icon: MapPin
            },
            {
              step: '03',
              title: 'Track Impact',
              description: 'Follow your donation journey and see exactly how your items help community members.',
              icon: TrendingUp
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} delay={index * 0.2}>
                <div className="text-center space-y-4">
                  <div className="relative mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center">
                      <span className="text-slate-900 font-bold text-sm">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold font-poppins">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Donation Categories */}
      <Section id="donation-categories">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Donation Categories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every item has the power to transform a life. Choose your category and start making a difference today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {donationCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                className="group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Card delay={index * 0.1} className="h-full text-center space-y-4">
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins">{category.title}</h3>
                  <p className="text-gray-600">{category.description}</p>
                  <p className="text-sm text-purple-600 font-semibold">{category.count}</p>
                  <Link
                    href="/donate"
                    className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-semibold group-hover:translate-x-1 transition-all duration-300"
                  >
                    <span>Donate Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Impact Stats */}
      <Section background="gradient">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Our <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real numbers, real impact, real change in communities across the nation.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="text-center space-y-4"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center animate-pulse-glow">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-4xl lg:text-5xl font-bold font-poppins gradient-text">{stat.number}</h3>
                  <p className="text-gray-700 font-semibold">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Success Stories */}
      <Section id="success-stories">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real people, real stories, real impact. See how donations are transforming lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <Card key={story.name} delay={index * 0.2} className="space-y-6">
              <div className="flex items-center space-x-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
                />
                <div>
                  <h3 className="text-xl font-bold font-poppins">{story.name}</h3>
                  <p className="text-purple-600 text-sm">{story.location}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{story.story}"</p>
              <div className="inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-700 text-sm font-semibold border border-purple-200">
                {story.category}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Featured Communities */}
      <Section id="communities" background="glass">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Featured <span className="gradient-text">Communities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the organizations making a difference with your donations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCommunities.map((community, index) => (
            <Card key={community.name} delay={index * 0.2} className="space-y-6 overflow-hidden">
              <div className="relative -m-6 mb-6">
                <img
                  src={community.image}
                  alt={community.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-amber-300 font-semibold">{community.impact}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold font-poppins">{community.name}</h3>
                  <p className="text-purple-600 text-sm flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {community.location}
                  </p>
                </div>
                <p className="text-gray-600">{community.description}</p>
                <Link
                  href="/impact"
                  className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-semibold hover:translate-x-1 transition-all duration-300"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            What <span className="gradient-text">Partners Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from community leaders about the impact of our donation platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.name} delay={index * 0.2} className="space-y-6">
              <div className="flex items-center space-x-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
                />
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-purple-600 text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-sm">{testimonial.organization}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Partners */}
      <Section background="gradient">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Trusted <span className="gradient-text">Partners</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Working alongside established organizations to maximize impact.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              className="glass-card p-6 text-center hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="font-semibold text-gray-700">{partner}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Newsletter CTA */}
      <Section className="text-center">
        <Card className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center animate-pulse-glow">
              <Mail className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins">
              Stay Connected with <span className="gradient-text">Impact Updates</span>
            </h2>
            <p className="text-xl text-gray-600">
              Get monthly impact reports, success stories, and exclusive donation opportunities.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
            />
            <motion.button
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </div>
        </Card>
      </Section>
    </>
  );
}