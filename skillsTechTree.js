const { useState, useEffect, useRef } = React;

function SkillsTechTree() {
  const [activeCategory, setActiveCategory] = useState('languages');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  
  // Define skill categories with metadata
  const skillCategories = {
    languages: [
      { name: 'Python', icon: '🐍', projects: 8, yearsExp: 4, relatedSkills: ['TensorFlow', 'scikit-learn'] },
      { name: 'Java', icon: '☕', projects: 6, yearsExp: 3, relatedSkills: ['Android', 'Spring'] },
      { name: 'C', icon: '©️', projects: 4, yearsExp: 2, relatedSkills: ['Assembly', 'Systems Programming'] },
      { name: 'JavaScript', icon: '💛', projects: 7, yearsExp: 3, relatedSkills: ['React.js', 'Node.js'] },
      { name: 'R', icon: '📊', projects: 3, yearsExp: 2, relatedSkills: ['Data Analysis', 'Statistics'] },
      { name: 'Assembly', icon: '⚙️', projects: 2, yearsExp: 1, relatedSkills: ['Computer Architecture', 'C'] },
      { name: 'MATLAB', icon: '🧮', projects: 3, yearsExp: 2, relatedSkills: ['Signal Processing', 'Data Visualization'] },
    ],
    frontend: [
      { name: 'HTML/CSS', icon: '🎨', projects: 10, yearsExp: 4, relatedSkills: ['UI Design', 'Web Accessibility'] },
      { name: 'React.js', icon: '⚛️', projects: 6, yearsExp: 2, relatedSkills: ['JavaScript', 'Redux'] },
      { name: 'React Native', icon: '📱', projects: 3, yearsExp: 1, relatedSkills: ['Mobile Development', 'Expo'] },
      { name: 'Tailwind CSS', icon: '💨', projects: 5, yearsExp: 2, relatedSkills: ['Responsive Design', 'CSS'] },
      { name: 'Bootstrap', icon: '🅱️', projects: 8, yearsExp: 3, relatedSkills: ['Responsive Design', 'CSS Frameworks'] },
      { name: 'Expo', icon: '📲', projects: 3, yearsExp: 1, relatedSkills: ['React Native', 'Mobile Development'] },
    ],
    backend: [
      { name: 'Node.js', icon: '🟢', projects: 5, yearsExp: 2, relatedSkills: ['Express', 'API Development'] },
      { name: 'MongoDB', icon: '🍃', projects: 4, yearsExp: 2, relatedSkills: ['NoSQL', 'Database Design'] },
      { name: 'APIs', icon: '🔌', projects: 7, yearsExp: 3, relatedSkills: ['RESTful Services', 'GraphQL'] },
      { name: 'Appwrite', icon: '☁️', projects: 2, yearsExp: 1, relatedSkills: ['Backend as a Service', 'Authentication'] },
    ],
    datascience: [
      { name: 'TensorFlow', icon: '🧠', projects: 3, yearsExp: 2, relatedSkills: ['Deep Learning', 'Neural Networks'] },
      { name: 'PyTorch', icon: '🔥', projects: 2, yearsExp: 1, relatedSkills: ['Machine Learning', 'Computer Vision'] },
      { name: 'scikit-learn', icon: '🤖', projects: 4, yearsExp: 2, relatedSkills: ['Machine Learning', 'Data Analysis'] },
      { name: 'Jupyter Notebooks', icon: '📓', projects: 6, yearsExp: 3, relatedSkills: ['Data Visualization', 'Python'] },
    ],
    tools: [
      { name: 'Git', icon: '📝', projects: 15, yearsExp: 4, relatedSkills: ['Version Control', 'Collaboration'] },
      { name: 'IntelliJ', icon: '🧩', projects: 10, yearsExp: 3, relatedSkills: ['Java Development', 'IDE'] },
      { name: 'PyCharm', icon: '🐍', projects: 8, yearsExp: 3, relatedSkills: ['Python Development', 'IDE'] },
    ],
    networking: [
      { name: 'TCP/IP', icon: '🌐', projects: 4, yearsExp: 2, relatedSkills: ['Network Protocols', 'Internet'] },
      { name: 'FTP', icon: '📤', projects: 3, yearsExp: 2, relatedSkills: ['File Transfer', 'Network Services'] },
      { name: 'IPv4/IPv6', icon: '🔢', projects: 3, yearsExp: 2, relatedSkills: ['IP Addressing', 'Network Routing'] },
    ],
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setHoveredSkill(null);
  };
  
  const handleSkillHover = (skill) => {
    setHoveredSkill(skill);
  };

  const handleSkillLeave = () => {
    setHoveredSkill(null);
  };

  const categoryLabels = {
    languages: '💻 Languages',
    frontend: '🖥️ Frontend',
    backend: '⚙️ Backend',
    datascience: '📊 Data Science',
    tools: '🛠️ Tools',
    networking: '🌐 Networking'
  };

  return (
    <div className="relative p-8">      
      <div className="relative max-w-6xl mx-auto">
        {/* Category Selector - Interactive Tech Menu */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4">
          <div className="inline-flex bg-slate-800 p-1 rounded-xl shadow-lg">
            {Object.keys(skillCategories).map(category => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
        </div>
        
        {/* Tech Tree Visualization */}
        <div className="flex flex-col md:flex-row gap-8 min-h-96">
          {/* Skills List */}
          <div className="md:w-3/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories[activeCategory].map(skill => (
              <div
                key={skill.name}
                className={`relative bg-slate-800 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer group
                  ${hoveredSkill === skill ? 'scale-105 shadow-lg shadow-blue-500/20' : ''}
                  ${hoveredSkill && hoveredSkill !== skill ? 'opacity-60 scale-95' : ''}
                `}
                onMouseEnter={() => handleSkillHover(skill)}
                onMouseLeave={handleSkillLeave}
              >
                {/* Skill Card with Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 group-hover:opacity-100 opacity-0 transition-opacity"></div>
                
                {/* Border Animation */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className={`absolute -inset-px bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 
                                  group-hover:opacity-100 transition-opacity rounded-lg
                                  ${hoveredSkill === skill ? 'opacity-100' : ''}`}>
                  </div>
                </div>
                
                <div className="relative p-5 z-10 bg-slate-800 m-px rounded-lg h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{skill.icon}</span>
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                  </div>
                  
                  <div className="text-sm text-gray-400 mt-auto">
                    <div className="flex justify-between mb-1">
                      <span>Projects</span>
                      <span className="font-mono bg-blue-900/30 px-2 rounded text-blue-300">
                        {skill.projects}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Experience</span>
                      <span className="font-mono bg-purple-900/30 px-2 rounded text-purple-300">
                        {skill.yearsExp} year{skill.yearsExp !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Skill Detail Panel */}
          <div className="md:w-2/5 bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 relative overflow-hidden">
            {hoveredSkill ? (
              <div className="animate-fadeIn">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl">{hoveredSkill.icon}</span>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {hoveredSkill.name}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-blue-400 mb-2 font-medium">Project Experience</h4>
                    <div className="flex gap-2">
                      {Array(hoveredSkill.projects).fill(0).map((_, i) => (
                        <div 
                          key={i} 
                          className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        ></div>
                      ))}
                      <span className="ml-2 text-gray-400">{hoveredSkill.projects} project{hoveredSkill.projects !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-purple-400 mb-2 font-medium">Years of Experience</h4>
                    <div className="flex items-center gap-2">
                      <div className="bg-slate-700 rounded-full h-2 flex-grow">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" 
                          style={{ width: `${Math.min(100, hoveredSkill.yearsExp * 20)}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-400">{hoveredSkill.yearsExp} year{hoveredSkill.yearsExp !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-blue-400 mb-2 font-medium">Related Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {hoveredSkill.relatedSkills.map(relatedSkill => (
                        <span 
                          key={relatedSkill}
                          className="px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full text-sm"
                        >
                          {relatedSkill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-500">
                <div className="text-6xl mb-4">👆</div>
                <p className="text-xl">Hover over a skill to see details</p>
                <p className="text-sm mt-2 max-w-xs">Explore your technology skills by category and discover connections between them</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Animation styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}

// Export the component
export default SkillsTechTree;