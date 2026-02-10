'use client'

import { useState } from 'react'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { ChevronRight, X } from 'lucide-react'

export default function CasesPage() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null)

  const cases = [
    {
      id: 'ecommerce-growth',
      title: 'E-Commerce Growth Campaign',
      category: 'Digital Marketing',
      description: '300% increase in online sales',
      image: '/placeholder.jpg',
      fullDescription:
        'Transforming an emerging e-commerce brand into a market leader through comprehensive digital marketing strategy.',
      challenge:
        'A newly launched fashion e-commerce brand was struggling with low traffic and conversion rates despite quality products.',
      solution:
        'We implemented a multi-channel marketing strategy including SEO optimization, PPC campaigns, social media marketing, and email nurturing.',
      results: [
        '300% increase in online sales within 6 months',
        '250% growth in website traffic',
        'Improved conversion rate from 1.2% to 4.8%',
        'Built engaged email list of 50,000+ subscribers',
      ],
    },
    {
      id: 'brand-relaunch',
      title: 'Brand Relaunch Strategy',
      category: 'Branding',
      description: 'Complete brand transformation',
      image: '/placeholder.jpg',
      fullDescription:
        'Repositioning an established but stale brand to capture millennial and Gen Z audiences.',
      challenge:
        'A 20-year-old company was losing market share to newer competitors. Their brand identity felt outdated and disconnected from target customers.',
      solution:
        'Complete brand audit, positioning strategy, new visual identity, messaging framework, and launch campaign across all channels.',
      results: [
        'New brand identity increased brand recognition by 85%',
        '150% increase in social media engagement',
        'Successfully attracted younger demographic',
        'Premium positioning allowing for 25% price increase',
      ],
    },
    {
      id: 'web-redesign',
      title: 'Website Redesign & Development',
      category: 'Web Development',
      description: 'Modern, fast, conversion-focused site',
      image: '/placeholder.jpg',
      fullDescription:
        'Building a high-performance website designed to convert visitors into qualified leads.',
      challenge:
        'Legacy website was slow, not mobile-friendly, and had poor user experience, leading to high bounce rates.',
      solution:
        'Complete website redesign with modern technologies, optimized for mobile, fast loading, and conversion-focused design.',
      results: [
        'Page load time reduced from 5.2s to 1.3s',
        '92% improvement in mobile user experience',
        'Conversion rate increased by 156%',
        '45% reduction in bounce rate',
      ],
    },
    {
      id: 'workflow-automation',
      title: 'Workflow Automation Suite',
      category: 'Automation',
      description: 'Reduced operational costs by 40%',
      image: '/placeholder.jpg',
      fullDescription:
        'Streamlining complex business processes through intelligent automation.',
      challenge:
        'Manual processes were consuming 60+ hours per week across multiple departments, leading to errors and inefficiencies.',
      solution:
        'Implemented workflow automation using integration of existing tools and custom automations to eliminate manual tasks.',
      results: [
        '40% reduction in operational costs',
        '60+ hours per week saved',
        '99.2% accuracy in automated processes',
        'Improved employee satisfaction and focus on strategic work',
      ],
    },
    {
      id: 'startup-growth',
      title: 'Startup Growth Strategy',
      category: 'Digital Marketing',
      description: 'From 0 to Series A in 18 months',
      image: '/placeholder.jpg',
      fullDescription:
        'Helping a SaaS startup achieve rapid growth and secure Series A funding.',
      challenge:
        'Pre-seed startup with innovative product but no marketing or brand presence, struggling to gain traction.',
      solution:
        'Comprehensive go-to-market strategy including product positioning, content marketing, sales enablement, and investor relations.',
      results: [
        'Grew user base from 0 to 5,000+ paying customers',
        'MRR increased to $150,000+',
        'Secured $3.5M Series A funding',
        'Named "Startup of the Year" in their industry',
      ],
    },
    {
      id: 'enterprise-digital',
      title: 'Enterprise Digital Transformation',
      category: 'Development',
      description: 'Legacy system modernization',
      image: '/placeholder.jpg',
      fullDescription:
        'Modernizing enterprise systems for a Fortune 500 company.',
      challenge:
        'Large enterprise with outdated systems, poor integration, and slow innovation cycles.',
      solution:
        'Complete digital transformation including cloud migration, system integration, modern web applications, and process automation.',
      results: [
        'Reduced system integration time by 75%',
        'Improved employee productivity by 35%',
        'Enabled faster time-to-market for new products',
        'Achieved 30% reduction in IT operational costs',
      ],
    },
  ]

  const categories = ['All', ...new Set(cases.map((c) => c.category))]
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredCases =
    selectedCategory === 'All' ? cases : cases.filter((c) => c.category === selectedCategory)

  return (
    <>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="bg-white pt-24 pb-16 md:pt-32 md:pb-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Our Cases</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Proven results across diverse industries and business models
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-white text-black border border-gray-300 hover:border-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCases.map((caseItem) => (
              <div
                key={caseItem.id}
                onClick={() => setSelectedCase(caseItem.id)}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-blue-500 cursor-pointer"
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
                    View Details <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Case Details */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {selectedCase && cases.find((c) => c.id === selectedCase) && (
              <div>
                {(() => {
                  const caseData = cases.find((c) => c.id === selectedCase)
                  return (
                    <>
                      <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
                        <h2 className="text-2xl font-bold text-black">{caseData?.title}</h2>
                        <button
                          onClick={() => setSelectedCase(null)}
                          className="text-gray-500 hover:text-black"
                        >
                          <X size={24} />
                        </button>
                      </div>

                      <div className="p-6">
                        <div className="mb-6">
                          <Image
                            src={caseData?.image || '/placeholder.jpg'}
                            alt={caseData?.title || 'Case'}
                            width={600}
                            height={300}
                            className="w-full rounded-lg object-cover mb-6"
                          />
                          <div className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                            {caseData?.category}
                          </div>
                          <p className="text-lg text-gray-700">{caseData?.fullDescription}</p>
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h3 className="text-lg font-bold text-black mb-2">Challenge</h3>
                            <p className="text-gray-700">{caseData?.challenge}</p>
                          </div>

                          <div>
                            <h3 className="text-lg font-bold text-black mb-2">Solution</h3>
                            <p className="text-gray-700">{caseData?.solution}</p>
                          </div>

                          <div>
                            <h3 className="text-lg font-bold text-black mb-4">Results</h3>
                            <ul className="space-y-2">
                              {caseData?.results.map((result, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-gray-700">
                                  <ChevronRight size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                  {result}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <button
                            onClick={() => {
                              setSelectedCase(null)
                              window.location.href = '/#contact'
                            }}
                            className="w-full bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all"
                          >
                            Start a Similar Project
                          </button>
                        </div>
                      </div>
                    </>
                  )
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Ready for Your Success Story?</h2>
          <p className="text-lg text-gray-700 mb-8">
            Let's discuss how we can deliver similar results for your business.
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
