
import React from 'react';
import { COMPANY_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="mb-6">
              <span className="text-xl font-bold text-[#0A2540]">CS Edu<span className="text-[#2ECC71]">Forge</span></span>
              <span className="block text-[8px] uppercase tracking-[0.2em] font-bold text-gray-400">Technologies</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Providing industry-aligned academic support services and professional certification programs for the next generation of engineers.
            </p>
            <div className="flex space-x-4">
               <a 
                href={COMPANY_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-colors text-[10px] font-bold"
                title="Follow us on LinkedIn"
               >
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                 </svg>
               </a>
               <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#2ECC71] hover:text-white cursor-pointer transition-colors text-[10px] font-bold">Tw</span>
               <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-[#2ECC71] hover:text-white cursor-pointer transition-colors text-[10px] font-bold">Fb</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-[#0A2540] font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/#/about" className="hover:text-[#2ECC71]">About Us</a></li>
              <li><a href="/#/projects" className="hover:text-[#2ECC71]">Projects Library</a></li>
              <li><a href="/#/courses" className="hover:text-[#2ECC71]">Internships</a></li>
              <li><a href="/#/verify" className="hover:text-[#2ECC71]">Verify Certificate</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#0A2540] font-bold text-sm uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <span className="font-semibold mr-2">Email:</span> {COMPANY_INFO.email}
              </li>
              <li className="flex items-center">
                <span className="font-semibold mr-2">Location:</span> {COMPANY_INFO.location}
              </li>
              <li className="flex items-center">
                <span className="font-semibold mr-2">Founder:</span> {COMPANY_INFO.founder}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8 text-center">
          <p className="text-xs text-gray-400 leading-relaxed max-w-2xl mx-auto mb-4">
            {COMPANY_INFO.disclaimer}
          </p>
          <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} CS EduForge Technologies. All Rights Reserved. MSME (Udyam) Registered.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
