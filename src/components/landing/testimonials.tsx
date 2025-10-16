'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star, Quote } from 'lucide-react'

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Content Creator',
      company: 'TechVlog',
      avatar: '/avatars/sarah.jpg',
      content: 'The voice quality is absolutely incredible. I can create professional podcast episodes in minutes instead of hours. The voice cloning feature saved me so much time.',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Marketing Director',
      company: 'Global Brands Inc.',
      avatar: '/avatars/marcus.jpg',
      content: 'We use Audio AI Studio for all our video dubbing needs. The lip-sync technology is spot-on and our international campaigns look professional.',
      rating: 5
    },
    {
      name: 'Emily Watson',
      role: 'E-learning Developer',
      company: 'EduTech Solutions',
      avatar: '/avatars/emily.jpg',
      content: 'The conversational AI feature transformed our online courses. Students can now have natural voice conversations with our AI tutors.',
      rating: 5
    },
    {
      name: 'David Kim',
      role: 'Game Developer',
      company: 'Indie Studios',
      avatar: '/avatars/david.jpg',
      content: 'Creating character voices for our games has never been easier. The variety of voices and languages available is impressive.',
      rating: 5
    },
    {
      name: 'Lisa Thompson',
      role: 'Accessibility Specialist',
      company: 'Inclusive Design Co.',
      avatar: '/avatars/lisa.jpg',
      content: 'The speech-to-text accuracy is outstanding. We use it to make our content accessible to hearing-impaired users.',
      rating: 5
    },
    {
      name: 'Alex Johnson',
      role: 'Podcast Producer',
      company: 'Audio Productions',
      avatar: '/avatars/alex.jpg',
      content: 'The music generation feature is a game-changer. We can create custom background music that perfectly matches our podcast themes.',
      rating: 5
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.9/5', label: 'Customer Rating' },
    { number: '24/7', label: 'Support' }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Loved by Creators Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of content creators, developers, and businesses who trust Audio AI Studio for their audio needs.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <Quote className="w-6 h-6 text-blue-200 mb-4" />
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <Avatar className="w-10 h-10 mr-3">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Create Amazing Audio?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already using Audio AI Studio to produce professional-quality audio content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Start Free Trial
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              View Pricing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}