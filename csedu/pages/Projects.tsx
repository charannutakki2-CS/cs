
import React from 'react';
import { PROJECTS_DATA } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#0A2540] mb-4">Academic Project Library</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our curated collection of industry-aligned project themes for final year students and researchers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-[10px] font-bold text-[#2ECC71] uppercase tracking-widest bg-green-50 px-2 py-1 rounded mb-4 inline-block">
                {p.category}
              </span>
              <h3 className="text-xl font-bold text-[#0A2540] mb-3">{p.title}</h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.technologies.map((tech, i) => (
                  <span key={i} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-semibold uppercase">
                    {tech}
                  </span>
                ))}
              </div>
              <button className="w-full py-2 bg-transparent border border-[#0A2540] text-[#0A2540] rounded-lg text-sm font-bold hover:bg-[#0A2540] hover:text-white transition-all">
                Inquire Details
              </button>
            </div>
          ))}
          {/* Mock additional categories */}
          <div className="bg-gray-100/50 rounded-2xl p-8 border border-dashed border-gray-300 flex flex-col items-center justify-center text-center">
             <div className="text-4xl mb-4 opacity-30">🚀</div>
             <h3 className="text-gray-500 font-bold italic">And 50+ Other Titles</h3>
             <p className="text-gray-400 text-xs mt-2">Customized according to university standards.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
