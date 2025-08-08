import React from 'react';
import { Mail, Phone, MapPin, Download, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 animate-pulse"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Hero Text */}
        <div className="animate-fade-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            <span className="block">Vijay</span>
            <span className="block text-blue-700">Perecharla</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 font-medium">
            Aspiring AI & ML Enthusiast | Web Developer
          </p>
        </div>

        {/* Contact Details */}
        <div className="animate-fade-up-delay-1 mb-8">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-700">
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-sm sm:text-base">vijayperecharla1@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-blue-600" />
              <span className="text-sm sm:text-base">+91 9390183466</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span className="text-sm sm:text-base">Gudlavalleru</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="group bg-blue-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-blue-800 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2">
            <Download className="w-5 h-5 group-hover:animate-bounce" />
            <span>Download Resume</span>
          </button>
          
          <button
            onClick={scrollToContact}
            className="group bg-transparent text-blue-700 px-8 py-4 rounded-lg font-medium text-lg border-2 border-blue-700 transition-all duration-300 hover:bg-blue-700 hover:text-white hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-5 h-5 group-hover:animate-pulse" />
            <span>Contact Me</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;