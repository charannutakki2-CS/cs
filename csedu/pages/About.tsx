
import React from 'react';
import { COMPANY_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-[#0A2540] mb-6">Empowering Technical Careers</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            CS EduForge Technologies is dedicated to bridging the critical skills gap in technical education. We provide industry-aligned projects, certifications, and internships designed to turn academic concepts into professional capabilities.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            To create a transparent, verification-enabled educational ecosystem where students can acquire industry-standard skills and legitimate credentials that recruiters can trust implicitly.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#2ECC71]">
              <div className="font-bold text-[#0A2540]">Integrity</div>
              <div className="text-xs text-gray-500">Verified credentials only.</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#2ECC71]">
              <div className="font-bold text-[#0A2540]">Innovation</div>
              <div className="text-xs text-gray-500">Industry-forward tech stack.</div>
            </div>
          </div>
        </div>
        <div className="bg-gray-100 rounded-3xl p-12 flex items-center justify-center">
          <div className="text-center">
             <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-6"></div>
             <h3 className="text-xl font-bold text-[#0A2540]">{COMPANY_INFO.founder}</h3>
             <p className="text-[#2ECC71] font-semibold text-sm uppercase tracking-widest">Founder & CEO</p>
             <p className="text-gray-500 text-xs mt-4 italic max-w-xs">"Building the foundation for tomorrow's software engineers through practical, verifiable excellence."</p>
          </div>
        </div>
      </section>

      <section className="bg-[#0A2540] py-20 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Compliance & Trust</h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            As a registered MSME (Udyam) service enterprise in India, we adhere to high standards of operational transparency. Our certification verification system is a testament to our commitment to legitimacy.
          </p>
          <div className="inline-block px-6 py-2 border border-gray-600 rounded-full text-xs text-gray-400 uppercase tracking-widest">
            Registered Entity: CS EduForge Technologies
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
