import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <GraduationCap className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Education
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-10 h-10 text-blue-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Bachelor of Technology
              </h3>
              
              <p className="text-lg text-blue-600 font-medium mb-4">
                Computer Science & Engineering (AIML)
              </p>
              
              <div className="flex items-center justify-center text-gray-600 mb-4">
                <Calendar className="w-5 h-5 mr-2" />
                <span>2024 – 2027</span>
              </div>
              
              <p className="text-gray-800 font-medium text-lg">
                Gudlavalleru Engineering College
              </p>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 font-medium">
                  <span>Specialization in AI & ML</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;