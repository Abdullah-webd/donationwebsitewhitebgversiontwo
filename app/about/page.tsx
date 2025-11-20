'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/ui/Hero';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Heart, Users, Globe, Award, Lightbulb, Target } from 'lucide-react';

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'Founder & CEO',
    bio: 'Former nonprofit director with 15 years of experience in community development and social impact.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: '#'
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    bio: 'Tech entrepreneur passionate about using technology to solve social problems and connect communities.',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: '#'
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Impact Director',
    bio: 'Social scientist and researcher focused on measuring and maximizing the impact of charitable giving.',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: '#'
  },
  {
    name: 'David Kim',
    role: 'Community Manager',
    bio: 'Former volunteer coordinator with deep connections to grassroots organizations nationwide.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: '#'
  }
];

const values = [
  {
    icon: Heart,
    title: 'Compassion First',
    description: 'Every decision we make is guided by empathy and genuine care for the communities we serve.'
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'We believe in the power of collective action to create positive change worldwide.'
  },
  {
    icon: Target,
    title: 'Transparency',
    description: 'Complete visibility into where donations go and how they make a difference.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Using cutting-edge technology to make giving more efficient and impactful.'
  }
];

const milestones = [
  { year: '2019', event: 'DonateFlow founded with a vision to revolutionize charitable giving' },
  { year: '2020', event: 'Processed our first 1,000 donations during the global pandemic' },
  { year: '2021', event: 'Partnered with 50+ community organizations across the United States' },
  { year: '2022', event: 'Reached 10,000 active donors and launched impact tracking features' },
  { year: '2023', event: 'Expanded to serve 150+ communities and processed 25,000+ donations' },
  { year: '2024', event: 'Launched corporate partnership program and mobile app' },
  { year: '2025', event: 'Celebrating 50,000+ lives impacted and expanding internationally' }
];

export default function About() {
  return (
    <>
      <Hero
        subtitle="Our Story"
        title="Building Bridges Through Giving"
        description="Founded on the belief that everyone deserves access to basic necessities, we connect generous hearts with communities in need through transparent, impactful donations."
        primaryButton={{
          text: 'Join Our Mission',
          href: '/donate'
        }}
        secondaryButton={{
          text: 'See Our Impact',
          href: '/impact'
        }}
      />

      {/* Mission Statement */}
      <Section background="glass">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-8">
            Our <span className="gradient-text">Mission</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed font-light">
              To create a world where generosity flows freely and every person has access to the resources they need to thrive.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              We bridge the gap between abundance and need, using technology to make giving transparent, efficient, and deeply meaningful. Every donation tells a story of human connection and positive change.
            </p>
          </div>
        </div>
      </Section>

      {/* Our Story */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins">
              How It All <span className="gradient-text">Started</span>
            </h2>
            <div className="space-y-4 text-gray-600">
              <p className="text-lg leading-relaxed">
                In 2019, our founder Sarah Johnson was volunteering at a local shelter when she witnessed the disconnect between willing donors and communities in need. People wanted to help but didn't know how, while organizations struggled to communicate their specific needs.
              </p>
              <p className="text-lg leading-relaxed">
                This experience sparked the idea for DonateFlow—a platform that would make giving as simple as online shopping while ensuring complete transparency about where donations go and how they're used.
              </p>
              <p className="text-lg leading-relaxed">
                What started as a small weekend project has grown into a platform that connects thousands of donors with communities nationwide, facilitating meaningful change one donation at a time.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-8 space-y-6">
              <img
                src="https://images.pexels.com/photos/6995251/pexels-photo-6995251.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community giving"
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-poppins">From Idea to Impact</h3>
                <p className="text-gray-600">
                  "I realized that technology could solve the transparency problem in charitable giving. People want to see their impact, and organizations need better ways to communicate their needs."
                </p>
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Sarah Johnson"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-sm text-purple-600">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Our Values */}
      <Section id="values" background="gradient">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These principles guide everything we do, from product development to community partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={value.title} delay={index * 0.1} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold font-poppins">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Team */}
      <Section id="team">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate individuals united by a shared vision of making the world more generous and connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={member.name} delay={index * 0.1} className="text-center space-y-4">
              <div className="relative mx-auto w-32 h-32">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-2xl"></div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold font-poppins">{member.name}</h3>
                <p className="text-purple-600 font-semibold">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section background="glass">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Key milestones in our mission to transform charitable giving.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500"></div>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  className="relative flex items-center space-x-8"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot */}
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-lg">
                    <span className="text-white font-bold text-sm">{milestone.year}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="glass-card flex-1 p-6">
                    <p className="text-gray-600 leading-relaxed">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Call to Action */}
      <Section className="text-center">
        <Card className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center animate-pulse-glow">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins">
              Join the <span className="gradient-text">Movement</span>
            </h2>
            <p className="text-xl text-gray-600">
              Become part of a community that believes in the power of giving to transform lives and build stronger communities.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/donate"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl font-bold text-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Donating
            </motion.a>
            <motion.a
              href="/contact"
              className="glass-button px-8 py-4 font-bold text-lg transition-all duration-300 text-gray-700 hover:text-gray-900"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </div>
        </Card>
      </Section>
    </>
  );
}