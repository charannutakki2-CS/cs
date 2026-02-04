
import React from 'react';
import { COMPANY_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl font-bold text-[#0A2540] mb-6">Get in Touch</h1>
            <p className="text-gray-600 mb-12 text-lg">
              Have questions about our certification programs or academic projects? Our team is ready to assist you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-[#2ECC71] p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#0A2540]">Email Support</h3>
                  <p className="text-gray-600">{COMPANY_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-[#2ECC71] p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h3 className="font-bold text-[#0A2540]">Registered Office</h3>
                  <p className="text-gray-600">Andhra Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
               <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest mb-2">Office Hours</h4>
               <p className="text-[#0A2540] font-medium">Monday - Saturday: 10:00 AM - 6:00 PM IST</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-[#0A2540] mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Full Name</label>
                  <input type="text" className="w-full p-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-[#2ECC71]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Email</label>
                  <input type="email" className="w-full p-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-[#2ECC71]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Subject</label>
                <select className="w-full p-3 border border-gray-100 bg-gray-50 rounded-lg outline-none">
                  <option>Project Guidance</option>
                  <option>Certification Inquiry</option>
                  <option>Internship Application</option>
                  <option>Institutional Partnership</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Message</label>
                <textarea rows={5} className="w-full p-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-[#2ECC71]"></textarea>
              </div>
              <button className="w-full bg-[#0A2540] text-white py-4 rounded-xl font-bold hover:bg-black transition-colors shadow-lg shadow-[#0A2540]/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
