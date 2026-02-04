
import React from 'react';
import { COURSES_DATA } from '../constants';

const Courses: React.FC = () => {
  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#0A2540] mb-4">Programs & Internships</h1>
          <p className="text-gray-600">Accelerate your technical career with verified skill-development programs.</p>
        </div>

        <div className="space-y-12">
          {['Course', 'Internship'].map((type) => (
            <div key={type}>
              <h2 className="text-2xl font-bold text-[#0A2540] border-l-4 border-[#2ECC71] pl-4 mb-8">
                {type === 'Course' ? 'Certification Programs' : 'Industry Internships'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {COURSES_DATA.filter(c => c.type === type).map((item) => (
                  <div key={item.id} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow bg-white">
                    <h3 className="text-xl font-bold text-[#0A2540] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 h-12 overflow-hidden">{item.description}</p>
                    <div className="flex items-center text-xs font-bold text-[#2ECC71] mb-6">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      {item.duration}
                    </div>
                    <div className="space-y-2 mb-6">
                      <p className="text-[10px] uppercase font-bold text-gray-400">Core Outcomes:</p>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((s, i) => (
                          <span key={i} className="bg-gray-50 border border-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="w-full bg-[#0A2540] text-white py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
                      Enroll Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-[#f0fff4] rounded-3xl border border-[#c6f6d5] text-center">
           <h3 className="text-xl font-bold text-[#276749] mb-4">Bulk Institutional Enrollment</h3>
           <p className="text-gray-600 max-w-2xl mx-auto mb-6">
             Are you a college TPO or HOD? We offer customized project guidance and certification batches for entire departments.
           </p>
           <button className="bg-[#2ECC71] text-white px-8 py-3 rounded-lg font-bold">Download Brochure</button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
