import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: 'Machine Learning',
      provider: 'Coursera',
      period: 'Apr 2025 – May 2025',
      type: 'Virtual',
      description: 'Comprehensive course covering machine learning algorithms, data preprocessing, and model evaluation techniques.'
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Award className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trainings & Certifications
          </h2>
        </div>

        <div className="grid gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {cert.title}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-600 mb-3">
                        <div className="font-medium text-purple-600">
                          {cert.provider}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {cert.period}
                        </div>
                        <div className="text-sm bg-gray-100 px-2 py-1 rounded">
                          {cert.type}
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 sm:ml-6">
                  <button className="group-hover:bg-purple-600 group-hover:text-white bg-purple-100 text-purple-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2">
                    <span>View Certificate</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;