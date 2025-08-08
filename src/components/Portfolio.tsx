import React from 'react';
import { Globe, ExternalLink, Github, Code, Trophy, Zap } from 'lucide-react';

const Portfolio: React.FC = () => {
  const portfolioLinks = [
    {
      name: 'CodeChef',
      url: 'https://www.codechef.com/users/vijay_perechar',
      icon: Code,
      description: 'Competitive Programming Profile',
      color: 'bg-orange-500'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Vijayperecharla',
      icon: Github,
      description: 'Open Source Projects & Repositories',
      color: 'bg-gray-800'
    },
    {
      name: 'HackerRank',
      url: 'https://www.hackerrank.com/profile/vijayperecharla1',
      icon: Trophy,
      description: 'Algorithm Challenges & Certifications',
      color: 'bg-green-500'
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/perecharlavijay/',
      icon: Zap,
      description: 'Data Structures & Algorithm Practice',
      color: 'bg-yellow-500'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Globe className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Portfolio Links
          </h2>
          <p className="text-lg text-gray-600">
            Explore my coding journey and projects across different platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2"
              >
                <div className="text-center">
                  <div className={`w-16 h-16 ${link.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {link.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {link.description}
                  </p>
                  
                  <div className="flex items-center justify-center text-blue-600 font-medium group-hover:text-blue-800 transition-colors duration-300">
                    <span>Visit Profile</span>
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;