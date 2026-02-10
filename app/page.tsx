'use client'

import React from "react"

import { useState } from 'react'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { ChevronRight, CheckCircle2, Users, Zap, Award } from 'lucide-react'

export default function Home() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // Services Data
  const services = [
    {
      id: 'digital-marketing',
      category: 'Marketing',
      name: 'Digital Marketing',
      description: 'Strategic campaigns that reach and convert your target audience',
      icon: '📱',
      details:
        'Comprehensive digital marketing strategies including SEO, PPC, social media management, and content marketing to drive traffic and conversions.',
    },
    {
      id: 'branding',
      category: 'Branding',
      name: 'Brand Identity Design',
      description: 'Create memorable visual identities that resonate with your audience',
      icon: '🎨',
      details:
        'Full branding solutions from logo design to brand guidelines, ensuring consistency across all touchpoints.',
    },
    {
      id: 'web-development',
      category: 'Development',
      name: 'Web Development',
      description: 'Fast, responsive websites built with modern technologies',
      icon: '💻',
      details:
        'Custom web development using Next.js, React, and other modern frameworks to build performant, scalable applications.',
    },
    {
      id: 'automation',
      category: 'Technology',
      name: 'Business Automation',
      description: 'Streamline operations with intelligent automation solutions',
      icon: '⚙️',
      details:
        'Automate repetitive tasks and workflows to improve efficiency and reduce operational costs.',
    },
  ]

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO, TechStartup Inc',
      text: 'Aigen Labs transformed our brand presence. The results exceeded our expectations within the first month.',
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Marketing Director, Global Corp',
      text: 'Their strategic approach and execution are unmatched. Highly recommend for any scale of business.',
    },
    {
      id: 3,
      name: 'Emma Davis',
      position: 'Founder, Creative Agency',
      text: 'Professional, responsive, and results-driven. Aigen Labs is our trusted partner for all digital needs.',
    },
  ]

  // Cases Data
  const cases = [
    {
      id: 1,
      title: 'E-Commerce Growth Campaign',
      category: 'Digital Marketing',
      description: '300% increase in online sales',
      image: '/placeholder.jpg',
    },
    {
      id: 2,
      title: 'Brand Relaunch Strategy',
      category: 'Branding',
      description: 'Complete brand transformation',
      image: '/placeholder.jpg',
    },
    {
      id: 3,
      title: 'Website Redesign & Development',
      category: 'Web Development',
      description: 'Modern, fast, conversion-focused site',
      image: '/placeholder.jpg',
    },
    {
      id: 4,
      title: 'Workflow Automation Suite',
      category: 'Automation',
      description: 'Reduced operational costs by 40%',
      image: '/placeholder.jpg',
    },
  ]

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setFormStatus('error')
      setTimeout(() => setFormStatus('idle'), 3000)
      return
    }

    // Success
    setFormStatus('success')
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setFormStatus('idle'), 3000)
  }

  return (
    <>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section
        id="home"
        className="bg-white pt-24 pb-16 md:pt-32 md:pb-24 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-4 leading-tight">
                We turn businesses into <span className="text-blue-500">brands</span>
              </h1>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Strategic marketing, branding, development, and automation solutions designed
                to accelerate your business growth and establish market authority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView()}
                  className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                >
                  Explore Services <ChevronRight size={20} />
                </button>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView()}
                  className="border-2 border-black text-black px-8 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition-all"
                >
                  Request Proposal
                </button>
              </div>
            </div>
            <div className="hidden md:block animate-fade-in-delayed">
              <Image
                src="/placeholder.jpg"
                alt="Hero Image"
                width={500}
                height={400}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Services</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() =>
                  setSelectedService(selectedService === service.id ? null : service.id)
                }
                className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-200 hover:border-blue-500"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <div className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {service.category}
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{service.name}</h3>
                <p className="text-gray-700 mb-4">{service.description}</p>

                {selectedService === service.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 animate-fade-in">
                    <p className="text-gray-600 text-sm mb-4">{service.details}</p>
                    <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                      See Details <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Aigen Labs Section */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Why Choose Aigen Labs?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Award-Winning',
                description: 'Recognized for excellence and innovation in digital solutions',
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Industry veterans with proven track record of success',
              },
              {
                icon: Zap,
                title: 'Fast Delivery',
                description: 'Efficient processes that deliver results without compromising quality',
              },
              {
                icon: CheckCircle2,
                title: '100% Dedicated',
                description: 'Your success is our priority with full commitment to growth',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-6">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <item.icon size={32} className="text-blue-600" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Image
              src="/placeholder.jpg"
              alt="About Aigen Labs"
              width={500}
              height={400}
              className="rounded-lg shadow-xl"
            />
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">About Aigen Labs</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded with a vision to revolutionize how businesses approach digital
                  transformation, Aigen Labs brings together creative thinking and technical
                  excellence.
                </p>
                <p>
                  We believe that successful growth requires more than just tools—it requires
                  strategy, innovation, and dedicated partnership. Our mission is to empower
                  businesses of all sizes to compete and thrive in the digital economy.
                </p>
                <p>
                  Our values center on transparency, excellence, and client success. We don't just
                  deliver projects; we build long-term relationships and become an extension of
                  your team.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: 'Clients Served', value: '150+' },
                  { label: 'Projects Completed', value: '500+' },
                  { label: 'Team Members', value: '25+' },
                  { label: 'Years Experience', value: '10+' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                    <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section id="cases" className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Our Cases</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Proven results across diverse industries and business models
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-blue-500"
              >
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <Image
                    src={caseItem.image || "/placeholder.svg"}
                    alt={caseItem.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
                </div>
                <div className="p-6">
                  <div className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {caseItem.category}
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">{caseItem.title}</h3>
                  <p className="text-gray-700 text-sm mb-4">{caseItem.description}</p>
                  <button className="text-blue-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                    View Case <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-700">Success stories from businesses we've helped grow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-lg p-8 shadow-md border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-black">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-700">
              Ready to transform your business? Let's start a conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: '📧',
                title: 'Email',
                value: 'hello@aigenlabs.com',
              },
              {
                icon: '📱',
                title: 'Phone',
                value: '+1 (234) 567-890',
              },
              {
                icon: '📍',
                title: 'Location',
                value: 'San Francisco, CA',
              },
            ].map((contact, idx) => (
              <div key={idx} className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-3xl mb-2">{contact.icon}</div>
                <p className="text-sm text-gray-600 mb-2">{contact.title}</p>
                <p className="font-semibold text-black">{contact.value}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form onSubmit={handleFormSubmit} className="bg-gray-50 rounded-lg p-8 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-black mb-2">Your Phone</label>
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleFormChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-black mb-2">Message</label>
              <textarea
                name="message"
                placeholder="How can we help?"
                value={formData.message}
                onChange={handleFormChange}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
              ></textarea>
            </div>

            {/* Status Messages */}
            {formStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                Message sent successfully! We will get back to you soon.
              </div>
            )}
            {formStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                Please fill in all required fields.
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fadeIn 0.6s ease-out 0.2s both;
        }
      `}</style>
    </>
  )
}
