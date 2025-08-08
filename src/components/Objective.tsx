import React from 'react';
import { Target } from 'lucide-react';

const Objective: React.FC = () => {
  return (
    <section id="objective" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Target className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Career Objective
          </h2>
        </div>

        <div className="relative">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-600 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
            
            <div className="relative z-10">
              <div className="text-6xl text-blue-100 mb-4">"</div>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed italic mb-6">
                Aspiring Artificial Intelligence and Machine Learning enthusiast pursuing B.Tech in CSE (AIML). 
                I am eager to contribute to real-world AI/ML and web development projects that create impact. 
                Seeking internships and opportunities that will challenge my skills and help me grow professionally.
              </p>
              <div className="flex justify-end">
                <div className="text-6xl text-blue-100 rotate-180">"</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Objective;