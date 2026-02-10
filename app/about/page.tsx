'use client'

import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { Lightbulb, Target, Heart } from 'lucide-react'

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'Founder & CEO',
      description: 'Strategic visionary with 15+ years in digital transformation',
    },
    {
      name: 'Maria Chen',
      role: 'Creative Director',
      description: 'Award-winning designer shaping brand identities across industries',
    },
    {
      name: 'David Lee',
      role: 'Technical Lead',
      description: 'Full-stack engineer building scalable solutions for growth',
    },
    {
      name: 'Sarah Williams',
      role: 'Strategy Consultant',
      description: 'Marketing strategist driving ROI and business growth',
    },
  ]

  return (
    <>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="bg-white pt-24 pb-16 md:pt-32 md:pb-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">About Aigen Labs</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Pioneering digital transformation for businesses ready to grow
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Image
              src="/placeholder.jpg"
              alt="Aigen Labs Team"
              width={500}
              height={400}
              className="rounded-lg shadow-xl"
            />
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Aigen Labs was founded on a simple belief: businesses shouldn't have to choose
                  between quality and affordability when it comes to digital solutions.
                </p>
                <p>
                  What started as a small team of passionate developers and designers has grown
                  into a full-service agency trusted by 150+ clients worldwide. We've helped
                  businesses achieve 300%+ growth, establish market-leading brands, and transform
                  their operations.
                </p>
                <p>
                  Today, we're still driven by the same mission: to empower every business with
                  world-class digital solutions that drive real growth and lasting impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Mission',
                description:
                  'Empower businesses of all sizes with strategic marketing, innovative design, and cutting-edge technology to compete and thrive in the digital economy.',
              },
              {
                icon: Lightbulb,
                title: 'Vision',
                description:
                  'Become the most trusted partner for digital transformation, known for delivering exceptional results and genuine partnerships with our clients.',
              },
              {
                icon: Heart,
                title: 'Values',
                description:
                  'Excellence, transparency, integrity, and client success. We believe in building long-term relationships built on trust and shared growth.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <item.icon size={32} className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-black">{item.title}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-16 text-center">
            Why We're Different
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Strategic Partnership',
                description:
                  'We don\'t just execute projects—we become an extension of your team, deeply understanding your business goals and market.',
              },
              {
                title: 'Data-Driven Decisions',
                description:
                  'Every strategy is backed by research and analytics. We measure everything and continuously optimize for better results.',
              },
              {
                title: 'End-to-End Solutions',
                description:
                  'From strategy to execution to optimization, we handle everything. No need for multiple agencies or contractors.',
              },
              {
                title: 'Proven Track Record',
                description:
                  '500+ successful projects, 150+ clients, and countless success stories. Our results speak louder than words.',
              },
              {
                title: 'Transparent Communication',
                description:
                  'Regular updates, clear reporting, and honest feedback. You\'ll always know exactly what we\'re doing and why.',
              },
              {
                title: 'Industry Expertise',
                description:
                  'Our team brings 10+ years of experience across diverse industries, ensuring we understand your unique challenges.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-black mb-4">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Team</h2>
            <p className="text-lg text-gray-700">Industry experts dedicated to your success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="bg-gray-300 h-32 rounded-lg mb-4"></div>
                <h3 className="text-lg font-bold text-black mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-gray-700 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '150+', label: 'Clients Served' },
              { value: '500+', label: 'Projects Completed' },
              { value: '25+', label: 'Team Members' },
              { value: '10+', label: 'Years Experience' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <p className="text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Let's Work Together</h2>
          <p className="text-lg text-gray-700 mb-8">
            Ready to partner with a team that's committed to your success? Let's start a conversation
            about your goals and how we can help you achieve them.
          </p>
          <button
            onClick={() => (window.location.href = '/#contact')}
            className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all"
          >
            Get in Touch
          </button>
        </div>
      </section>

      <Footer />
    </>
  )
}
