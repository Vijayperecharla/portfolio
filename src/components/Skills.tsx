import React, { useState, useEffect, useRef } from 'react';
import { Rocket, Code, Brain, TrendingUp, Database } from 'lucide-react';

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState('programming');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillCategories = {
    programming: {
      icon: Code,
      label: 'Programming',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Java', level: 75 },
        { name: 'C Programming', level: 80 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'Web Development', level: 80 }
      ]
    },
    aiml: {
      icon: Brain,
      label: 'AI/ML',
      skills: [
        { name: 'Machine Learning', level: 75 },
        { name: 'Artificial Intelligence', level: 70 },
        { name: 'Cloud Computing', level: 65 }
      ]
    },
    marketing: {
      icon: TrendingUp,
      label: 'Marketing',
      skills: [
        { name: 'Social Media Marketing', level: 80 },
        { name: 'Email Marketing', level: 75 },
        { name: 'Digital Marketing', level: 70 }
      ]
    },
    others: {
      icon: Database,
      label: 'Others',
      skills: [
        { name: 'Computer Networks', level: 70 },
        { name: 'DBMS', level: 75 },
        { name: 'Optimization', level: 65 },
        { name: 'English Proficiency', level: 90 }
      ]
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Rocket className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12">
          {Object.entries(skillCategories).map(([key, category]) => {
            const IconComponent = category.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center space-x-2 px-6 py-3 m-2 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === key
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            {skillCategories[activeTab as keyof typeof skillCategories].label} Skills
          </h3>
          
          <div className="grid gap-6">
            {skillCategories[activeTab as keyof typeof skillCategories].skills.map((skill, index) => (
              <div key={skill.name} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-800">{skill.name}</span>
                  <span className="text-blue-600 font-bold">{skill.level}%</span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 100}ms`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;