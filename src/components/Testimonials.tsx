import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      score: 'Band 8.5',
      location: 'Delhi',
      image: 'PS',
      review: "Bharatiya IELTS Academy changed my life! Their personalized approach and expert guidance helped me achieve Band 8.5 in just 3 months. The speaking practice sessions were incredibly helpful.",
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      score: 'Band 8.0',
      location: 'Mumbai',
      image: 'RK',
      review: "The mock tests were exactly like the real IELTS exam. My instructor provided detailed feedback that helped me improve my writing significantly. Highly recommend to everyone!",
      rating: 5
    },
    {
      name: 'Anjali Patel',
      score: 'Band 9.0',
      location: 'Bangalore',
      image: 'AP',
      review: "Amazing faculty and study material! I scored Band 9 overall with their comprehensive course. The online classes were convenient and the support was exceptional throughout my journey.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our successful students have to say about their journey with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 
                transform hover:-translate-y-1 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-blue-100">
                <Quote className="w-8 h-8" />
              </div>

              {/* Stars */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-gray-700 mb-8 leading-relaxed text-lg">
                "{testimonial.review}"
              </blockquote>

              {/* Student Info */}
              <div className="flex items-center">
                {/* Avatar */}
                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 
                  rounded-full text-white font-bold text-lg mr-4">
                  {testimonial.image}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                  <div className="text-blue-600 font-semibold">{testimonial.score}</div>
                  <div className="text-gray-500 text-sm">{testimonial.location}</div>
                </div>
              </div>

              {/* Success Badge */}
              <div className="absolute -top-3 -left-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Success Story
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-gray-600 mb-6">Start your IELTS journey today and achieve your dream score</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold 
                transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                Book Free Consultation
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 
                rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                View All Success Stories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;