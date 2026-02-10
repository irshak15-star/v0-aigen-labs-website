'use client'

import React from "react"

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle')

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
    setFormData({ name: '', email: '', phone: '', company: '', message: '' })
    setTimeout(() => setFormStatus('idle'), 3000)
  }

  return (
    <>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="bg-white pt-24 pb-16 md:pt-32 md:pb-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Get in Touch</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Ready to transform your business? Let's start a conversation about your goals and how we can help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'hello@aigenlabs.com',
                subtext: 'Response within 24 hours',
              },
              {
                icon: Phone,
                title: 'Phone',
                value: '+1 (234) 567-890',
                subtext: 'Available 9am-6pm PT',
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'San Francisco, CA',
                subtext: 'United States',
              },
              {
                icon: Clock,
                title: 'Response Time',
                value: 'Quick Turnaround',
                subtext: 'Usually within 2 hours',
              },
            ].map((contact, idx) => {
              const IconComponent = contact.icon
              return (
                <div key={idx} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <IconComponent size={24} className="text-blue-600" />
                    </div>
                    <h3 className="font-bold text-black">{contact.title}</h3>
                  </div>
                  <p className="font-semibold text-black mb-1">{contact.value}</p>
                  <p className="text-sm text-gray-600">{contact.subtext}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Form */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-black mb-8">Send us a Message</h2>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Your Name
                    </label>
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
                    <label className="block text-sm font-semibold text-black mb-2">
                      Your Email
                    </label>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Message</label>
                  <textarea
                    name="message"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                  ></textarea>
                </div>

                {/* Status Messages */}
                {formStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                    Message sent successfully! We will get back to you soon.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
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

            {/* Side Information */}
            <div>
              <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                <h3 className="text-lg font-bold text-black mb-6">What happens next?</h3>
                <div className="space-y-6">
                  {[
                    {
                      step: '1',
                      title: 'We Review Your Message',
                      description: 'Our team carefully reviews your inquiry',
                    },
                    {
                      step: '2',
                      title: 'Initial Consultation',
                      description: 'We call to discuss your goals and needs',
                    },
                    {
                      step: '3',
                      title: 'Custom Proposal',
                      description: 'We create a tailored solution and timeline',
                    },
                    {
                      step: '4',
                      title: 'Let\'s Get Started',
                      description: 'We begin transforming your business',
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                          {item.step}
                        </div>
                        <h4 className="font-bold text-black">{item.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 ml-11">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-blue-50 rounded-lg p-6 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <span className="font-bold">Prefer messaging?</span> Use our WhatsApp button to send us a quick message directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                question: 'How do we price our services?',
                answer:
                  'We offer flexible pricing models including project-based, hourly, and retainer options. We can work with any budget and will discuss what works best for your needs.',
              },
              {
                question: 'What industries do you serve?',
                answer:
                  'We work with startups, SMBs, and enterprises across diverse industries including tech, e-commerce, healthcare, finance, and more.',
              },
              {
                question: 'What is your typical project timeline?',
                answer:
                  'Projects vary, but typically range from 4-12 weeks depending on complexity. We provide detailed timelines after understanding your requirements.',
              },
              {
                question: 'Do you offer ongoing support?',
                answer:
                  'Yes! We offer maintenance, optimization, and support packages to ensure your solution continues to deliver results.',
              },
              {
                question: 'How do you keep clients updated?',
                answer:
                  'We provide regular updates, weekly check-ins, and detailed reporting. Transparency and communication are core values.',
              },
              {
                question: 'What is your contract term?',
                answer:
                  'We offer flexible terms from project-based engagements to monthly retainers. We can customize arrangements to fit your needs.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-black mb-3">{item.question}</h3>
                <p className="text-gray-700">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Still have questions?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Our team is ready to help. Reach out through your preferred channel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@aigenlabs.com"
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all"
            >
              Send Email
            </a>
            <a
              href="tel:+1234567890"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-all"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
