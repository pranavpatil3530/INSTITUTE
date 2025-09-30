import React from 'react';
import { Play, BookOpen, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 lg:pt-24 pb-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Achieve Your{' '}
              <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Dream Score
              </span>{' '}
              with{' '}
              <span className="text-orange-500 bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                India's #1 IELTS Institute
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Join thousands of successful students who achieved Band 8+ scores with our proven methodology, 
              expert faculty, and comprehensive study materials designed for Indian students.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Book a free demo class"
              >
                <BookOpen className="w-5 h-5" />
                Book Free Demo Class
              </button>
              
              <button 
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Watch success stories of our students"
              >
                <Play className="w-5 h-5" />
                Watch Success Stories
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8 mt-12 text-center lg:text-left">
              <div>
                <div className="text-3xl font-bold text-blue-600">5000+</div>
                <div className="text-gray-600 font-medium">Students Trained</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">8.5</div>
                <div className="text-gray-600 font-medium">Average Band Score</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">95%</div>
                <div className="text-gray-600 font-medium">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="flex-1 relative">
            <div className="relative">
              {/* Live & Online Classes Badge */}
              <div className="absolute -top-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg z-10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  Live & Online Classes
                </div>
              </div>

              {/* Hero Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-orange-100">
                <img
                  src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Students studying together for IELTS exam in a classroom environment"
                  className="w-full h-96 lg:h-[500px] object-cover"
                  loading="eager"
                />
                
                {/* Overlay Stats Card */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-orange-500 rounded-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Band 8.5+</div>
                      <div className="text-sm text-gray-600">Guaranteed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-8 -right-4 bg-blue-600 text-white p-3 rounded-lg shadow-lg animate-bounce">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;