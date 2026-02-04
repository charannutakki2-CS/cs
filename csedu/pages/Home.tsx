
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    { title: 'Academic Projects', desc: 'Guidance and support for final year academic projects across various domains.', icon: '🎓' },
    { title: 'Certifications', desc: 'Industry-aligned certification programs to boost your technical portfolio.', icon: '📜' },
    { title: 'Internships', desc: 'Practical exposure through skill-development internship programs.', icon: '💼' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#0A2540] py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-10">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white tracking-tighter">CS Edu<span className="text-[#2ECC71]">Forge</span></span>
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-gray-400">Technologies</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Build Skills. <span className="text-[#2ECC71]">Earn Credentials.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            Bridge the gap between academic learning and industry expectations with 
            industry-aligned projects and certified programs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/courses" className="bg-[#2ECC71] hover:bg-[#27ae60] text-white px-8 py-3 rounded-lg font-bold text-lg transition-all shadow-lg">
              Browse Programs
            </Link>
            <Link to="/verify" className="bg-transparent border-2 border-white hover:bg-white hover:text-[#0A2540] text-white px-8 py-3 rounded-lg font-bold text-lg transition-all">
              Verify Certificate
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-[#0A2540]">500+</p>
            <p className="text-sm text-gray-500 font-medium">Students Mentored</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#0A2540]">100+</p>
            <p className="text-sm text-gray-500 font-medium">Projects Guided</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#0A2540]">50+</p>
            <p className="text-sm text-gray-500 font-medium">College Collaborations</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#0A2540]">100%</p>
            <p className="text-sm text-gray-500 font-medium">Verification Ready</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">Our Expertise</h2>
            <div className="w-20 h-1 bg-[#2ECC71] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className="text-4xl mb-6">{f.icon}</div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3 group-hover:text-[#2ECC71] transition-colors">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{f.desc}</p>
                <Link to={f.title.includes('Project') ? '/projects' : '/courses'} className="text-[#2ECC71] font-semibold text-sm flex items-center hover:underline">
                  Learn More 
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Promotion */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-[#0A2540] mb-6 leading-tight">Authenticity You Can Trust</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Every certificate issued by CS EduForge Technologies comes with a unique ID and is logged in our central verification system. Recruiters and institutions can instantly verify credentials 24/7.
            </p>
            <ul className="space-y-4 mb-8">
              {['QR Code Compatible', 'Tamper-resistant Database', 'Secure Cloud Access'].map((item, idx) => (
                <li key={idx} className="flex items-center text-sm font-medium text-gray-700">
                  <span className="bg-[#2ECC71] rounded-full p-1 mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/verify" className="inline-block bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              Try Verification System
            </Link>
          </div>
          <div className="md:w-1/2">
            <div className="bg-gray-100 rounded-2xl p-10 relative overflow-hidden">
               <div className="bg-white rounded-lg shadow-xl p-6 transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Certificate of Excellence</div>
                    <div className="text-[10px] font-bold text-[#0A2540]">CS EduForge</div>
                  </div>
                  <div className="text-center py-6">
                    <div className="text-lg font-semibold text-gray-800">CANDIDATE NAME</div>
                    <div className="text-xs text-gray-500 mt-2">Internship Program Completed</div>
                  </div>
                  <div className="flex justify-between items-end mt-4 pt-4 border-t border-gray-100">
                     <div className="text-[8px] text-gray-400 font-bold">ID: CSEF-2024-XXXX</div>
                     <div className="w-10 h-10 bg-[#0A2540] rounded flex items-center justify-center text-white font-bold text-[6px]">QR CODE</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
