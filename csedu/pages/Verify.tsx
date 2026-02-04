
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Certificate, CertificateStatus } from '../types';

const Verify: React.FC = () => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState<Certificate | null | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const idFromUrl = params.get('id');
    if (idFromUrl) {
      setCertId(idFromUrl);
      performVerification(idFromUrl);
    }
  }, [location]);

  const performVerification = (id: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const found = storageService.getCertificateById(id.trim());
      setResult(found || null);
      setIsLoading(false);
    }, 800);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    performVerification(certId);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 text-[#0A2540]">
      {/* Hide this during print */}
      <div className="max-w-3xl mx-auto print:hidden">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Credential Verification Portal</h1>
          <p className="text-gray-600">Securely verify the authenticity of academic projects and certifications issued by CS EduForge Technologies.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <form onSubmit={handleVerify} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="e.g., CSEF-2024-0001"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              className="flex-grow p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2ECC71] text-lg font-mono"
              required
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#0A2540] text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Search Registry'}
            </button>
          </form>
        </div>

        {result === null && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-xl text-center animate-pulse">
            <div className="text-red-600 text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-bold text-red-800 mb-2">Registry Record Not Found</h3>
            <p className="text-red-600">The Certificate ID "{certId}" is not recognized by our system. Please verify the ID or contact support.</p>
          </div>
        )}
      </div>

      {result && (
        <div className="max-w-5xl mx-auto mt-8">
          {/* Action Bar - Hide on print */}
          <div className="flex justify-between items-center mb-6 print:hidden">
             <div className="flex items-center text-sm font-bold text-[#2ECC71]">
                <span className="w-2 h-2 bg-[#2ECC71] rounded-full mr-2 animate-ping"></span>
                Official Verification Successful
             </div>
             <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-[#0A2540] text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-black transition-all"
             >
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
               Print Official Certificate
             </button>
          </div>

          {/* Professional Certificate Template */}
          <div className="certificate-container bg-white shadow-2xl border-[12px] border-[#0A2540] p-12 relative overflow-hidden print:shadow-none print:border-8 print:m-0 print:p-8">
            {/* Watermark Logo Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none text-[300px] font-black">
              CSEF
            </div>

            {/* Corner Accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#2ECC71] opacity-10 transform translate-x-16 -translate-y-16 rotate-45"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#2ECC71] opacity-10 transform -translate-x-16 translate-y-16 rotate-45"></div>

            <div className="relative z-10 text-center">
              <div className="mb-8">
                <span className="text-2xl font-bold text-[#0A2540]">CS Edu<span className="text-[#2ECC71]">Forge</span></span>
                <span className="block text-[10px] uppercase tracking-[0.4em] font-bold text-gray-500 mt-1">Technologies</span>
              </div>
              
              <div className="text-[#0A2540] mb-8">
                <h2 className="text-4xl font-black uppercase tracking-widest mb-2">Certificate of Completion</h2>
                <div className="h-1 w-48 bg-[#2ECC71] mx-auto"></div>
              </div>

              <p className="text-gray-500 italic mb-6">This credential is proudly presented to</p>
              
              <h3 className="text-5xl font-bold text-[#0A2540] mb-8 border-b-2 border-gray-100 inline-block px-12 pb-2">
                {result.candidateName}
              </h3>

              <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed mb-10">
                for successful completion of the <span className="font-bold text-[#0A2540]">{result.programName}</span> {result.type.toLowerCase()} program 
                with a duration of <span className="font-bold">{result.duration}</span>. 
                The candidate has demonstrated exceptional proficiency in industry-standard practices and technical execution.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 items-end">
                <div className="text-center">
                  <div className="font-mono text-sm font-bold text-[#0A2540] border-b border-gray-300 pb-2 mb-2">
                    {result.issueDate}
                  </div>
                  <span className="text-[10px] uppercase font-bold text-gray-400">Date of Issuance</span>
                </div>

                <div className="flex flex-col items-center">
                  {result.qrCode && (
                    <div className="bg-white p-2 border border-gray-200 rounded-lg shadow-sm mb-2">
                      <img src={result.qrCode} alt="Verification QR" className="w-24 h-24" />
                    </div>
                  )}
                  <span className="text-[8px] uppercase font-bold text-[#2ECC71] tracking-widest">Scan to Verify Authenticity</span>
                </div>

                <div className="text-center">
                  <div className="font-serif italic text-lg text-[#0A2540] border-b border-gray-300 pb-2 mb-2 px-4">
                    N.C.S. Subrahmanyam
                  </div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">Founder & CEO, CS EduForge</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between text-left gap-6">
                <div className="flex-1">
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Credential Registry Details</p>
                  <div className="grid grid-cols-2 gap-x-4 text-[11px]">
                    <span className="text-gray-500">Certificate ID:</span>
                    <span className="font-mono font-bold">{result.id}</span>
                    <span className="text-gray-500">Status:</span>
                    <span className="text-[#2ECC71] font-bold">{result.status}</span>
                  </div>
                </div>
                <div className="flex-1 text-right md:text-right print:text-right">
                  <p className="text-[9px] text-gray-400 leading-tight">
                    CS EduForge Technologies (MSME Registered Service Enterprise)<br />
                    This document is digitally verified. No physical signature required.<br />
                    Verify online at: cseduforge.in/verify
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center print:hidden">
            <p className="text-xs text-gray-400">
              Note: This is an official digital record of achievement. For bulk verification requests, institutions may contact our administrative office.
            </p>
          </div>
        </div>
      )}

      {/* Print Specific CSS */}
      <style>{`
        @media print {
          nav, footer, .print\\:hidden {
            display: none !important;
          }
          body {
            background-color: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .certificate-container {
            box-shadow: none !important;
            border-width: 8px !important;
            margin: 0 !important;
            width: 100% !important;
            page-break-inside: avoid;
          }
          @page {
            size: landscape;
            margin: 1cm;
          }
        }
      `}</style>
    </div>
  );
};

export default Verify;
