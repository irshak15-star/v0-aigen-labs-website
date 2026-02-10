'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function ServicesPage() {
  const serviceCategories = [
    {
      name: 'Digital Marketing',
      description: 'Strategic campaigns that reach and convert your target audience',
      icon: '📱',
      services: [
        'Search Engine Optimization (SEO)',
        'Pay-Per-Click Advertising (PPC)',
        'Social Media Management',
        'Content Marketing & Strategy',
        'Email Marketing Campaigns',
        'Marketing Analytics & Reporting',
      ],
      details:
        'Our digital marketing services are designed to maximize your online visibility and drive qualified leads. We combine data-driven strategies with creative execution to deliver measurable results across all channels.',
    },
    {
      name: 'Brand Identity Design',
      description: 'Create memorable visual identities that resonate with your audience',
      icon: '🎨',
      services: [
        'Logo Design',
        'Brand Guidelines',
        'Color & Typography Systems',
        'Brand Strategy & Positioning',
        'Visual Identity Development',
        'Packaging Design',
      ],
      details:
        'We craft distinctive brand identities that capture your business essence and resonate with your target market. From logo design to comprehensive brand guidelines, we ensure consistency and impact across all touchpoints.',
    },
    {
      name: 'Web Development',
      description: 'Fast, responsive websites built with modern technologies',
      icon: '💻',
      services: [
        'Custom Website Development',
        'E-Commerce Solutions',
        'Web Application Development',
        'Mobile-Responsive Design',
        'Performance Optimization',
        'Maintenance & Support',
      ],
      details:
        'We build high-performance websites and applications using cutting-edge technologies. Our focus on user experience, speed, and conversion optimization ensures your digital presence drives business results.',
    },
    {
      name: 'Business Automation',
      description: 'Streamline operations with intelligent automation solutions',
      icon: '⚙️',
      services: [
        'Workflow Automation',
        'Process Optimization',
        'Integration Services',
        'CRM Implementation',
        'Data Management Solutions',
        'Custom Tool Development',
      ],
      details:
        'Streamline your operations and reduce costs with intelligent automation. We identify bottlenecks and implement smart solutions that free up your team to focus on strategic growth.',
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
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Our Services</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your business needs and growth goals
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((category, idx) => (
            <div
              key={idx}
              className={`mb-16 ${idx !== serviceCategories.length - 1 ? 'pb-16 border-b border-gray-200' : ''}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {idx % 2 === 0 ? (
                  <>
                    <div>
                      <div className="text-5xl mb-4">{category.icon}</div>
                      <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                        {category.name}
                      </h2>
                      <p className="text-lg text-gray-700 mb-6">{category.details}</p>

                      <h3 className="text-lg font-bold text-black mb-4">Services Include:</h3>
                      <ul className="space-y-3 mb-8">
                        {category.services.map((service, sidx) => (
                          <li key={sidx} className="flex items-center gap-3 text-gray-700">
                            <ChevronRight size={20} className="text-blue-500 flex-shrink-0" />
                            {service}
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => document.getElementById('contact-section')?.scrollIntoView()}
                        className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                      >
                        Get Started
                      </button>
                    </div>
                    <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-200">
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-bold text-black mb-2">Why Choose This Service?</h4>
                          <p className="text-gray-700 text-sm">
                            Our team has proven expertise and delivers measurable results for businesses
                            across industries.
                          </p>
                        </div>
                        <div className="border-t border-gray-200 pt-6">
                          <h4 className="font-bold text-black mb-2">Timeline</h4>
                          <p className="text-gray-700 text-sm">
                            Projects typically start delivering results within 4-8 weeks, with ongoing
                            optimization for sustained growth.
                          </p>
                        </div>
                        <div className="border-t border-gray-200 pt-6">
                          <h4 className="font-bold text-black mb-2">Investment</h4>
                          <p className="text-gray-700 text-sm">
                            Flexible pricing models tailored to your budget and business size. We work
                            with startups to enterprises.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-200 order-2 md:order-1">
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-bold text-black mb-2">Why Choose This Service?</h4>
                          <p className="text-gray-700 text-sm">
                            Our team has proven expertise and delivers measurable results for businesses
                            across industries.
                          </p>
                        </div>
                        <div className="border-t border-gray-200 pt-6">
                          <h4 className="font-bold text-black mb-2">Timeline</h4>
                          <p className="text-gray-700 text-sm">
                            Projects typically start delivering results within 4-8 weeks, with ongoing
                            optimization for sustained growth.
                          </p>
                        </div>
                        <div className="border-t border-gray-200 pt-6">
                          <h4 className="font-bold text-black mb-2">Investment</h4>
                          <p className="text-gray-700 text-sm">
                            Flexible pricing models tailored to your budget and business size. We work
                            with startups to enterprises.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="order-1 md:order-2">
                      <div className="text-5xl mb-4">{category.icon}</div>
                      <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                        {category.name}
                      </h2>
                      <p className="text-lg text-gray-700 mb-6">{category.details}</p>

                      <h3 className="text-lg font-bold text-black mb-4">Services Include:</h3>
                      <ul className="space-y-3 mb-8">
                        {category.services.map((service, sidx) => (
                          <li key={sidx} className="flex items-center gap-3 text-gray-700">
                            <ChevronRight size={20} className="text-blue-500 flex-shrink-0" />
                            {service}
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => document.getElementById('contact-section')?.scrollIntoView()}
                        className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                      >
                        Get Started
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact-section" className="py-16 md:py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss which services are right for your goals and create a winning strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all"
            >
              Start Your Project
            </Link>
            <Link
              href="/#contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-all"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
