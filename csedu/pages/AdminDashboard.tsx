
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { Certificate, CertificateStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [newCert, setNewCert] = useState<Partial<Certificate>>({
    type: 'Certification',
    status: CertificateStatus.VERIFIED,
    issueDate: new Date().toISOString().split('T')[0],
    skillsAcquired: [],
    projectInvolvement: ''
  });
  const [skillsInput, setSkillsInput] = useState('');
  const [bulkFile, setBulkFile] = useState<File | null>(null);
  const [bulkPreview, setBulkPreview] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!storageService.getAuth()) {
      navigate('/admin');
      return;
    }
    setCerts(storageService.getCertificates());
  }, [navigate]);

  const handleLogout = () => {
    storageService.clearAuth();
    navigate('/admin');
  };

  const handleOpenEdit = (cert: Certificate) => {
    setEditingCertId(cert.id);
    setNewCert(cert);
    setSkillsInput(cert.skillsAcquired?.join(', ') || '');
    setShowAddModal(true);
  };

  const handleViewCert = (id: string) => {
    window.open(`/#/verify?id=${id}`, '_blank');
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setShowBulkModal(false);
    setEditingCertId(null);
    setNewCert({
      type: 'Certification',
      status: CertificateStatus.VERIFIED,
      issueDate: new Date().toISOString().split('T')[0],
      skillsAcquired: [],
      projectInvolvement: ''
    });
    setSkillsInput('');
    setBulkFile(null);
    setBulkPreview([]);
  };

  const generateCertId = () => {
    return `CSEF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  };

  const handleSaveCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s !== '');
    
    if (editingCertId) {
      const cert: Certificate = {
        ...newCert as Certificate,
        skillsAcquired: skills
      };
      storageService.updateCertificate(cert);
    } else {
      const id = generateCertId();
      const cert: Certificate = {
        ...newCert as Certificate,
        id,
        skillsAcquired: skills
      };
      storageService.addCertificate(cert);
    }
    
    setCerts(storageService.getCertificates());
    handleCloseModal();
  };

  const parseCSV = (text: string) => {
    const lines = text.split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const dataRows = lines.slice(1).filter(line => line.trim() !== '');

    return dataRows.map(row => {
      // Basic CSV parsing that handles commas within quotes
      const values: string[] = [];
      let current = '';
      let inQuotes = false;
      for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"' && row[i+1] === '"') {
          current += '"';
          i++;
        } else if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());

      const obj: any = {};
      headers.forEach((header, index) => {
        obj[header] = values[index];
      });
      return obj;
    });
  };

  const handleBulkFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBulkFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const parsed = parseCSV(text);
        setBulkPreview(parsed);
      };
      reader.readAsText(file);
    }
  };

  const handleBulkUpload = () => {
    if (bulkPreview.length === 0) return;

    const newCertificates: Certificate[] = bulkPreview.map(item => ({
      id: generateCertId(),
      candidateName: item.candidatename || item.name || 'Unknown',
      programName: item.programname || item.program || 'N/A',
      type: (item.type || 'Certification') as any,
      duration: item.duration || 'N/A',
      issueDate: item.issuedate || new Date().toISOString().split('T')[0],
      status: CertificateStatus.VERIFIED,
      skillsAcquired: item.skills ? item.skills.split(';').map((s: string) => s.trim()) : [],
      projectInvolvement: item.project || ''
    }));

    storageService.bulkAddCertificates(newCertificates);
    setCerts(storageService.getCertificates());
    handleCloseModal();
  };

  const toggleStatus = (id: string, current: CertificateStatus) => {
    const next = current === CertificateStatus.VERIFIED ? CertificateStatus.REVOKED : CertificateStatus.VERIFIED;
    storageService.updateCertificateStatus(id, next);
    setCerts(storageService.getCertificates());
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0A2540] text-white hidden md:block">
        <div className="p-6 border-b border-gray-700">
          <div className="font-bold tracking-tight text-white uppercase text-xs">CS EduForge Admin</div>
          <div className="text-[10px] text-gray-400 mt-1 uppercase">Institutional Panel</div>
        </div>
        <nav className="p-4 space-y-2">
          <div className="bg-[#2ECC71] px-4 py-2 rounded-lg text-sm font-bold">Certificate Registry</div>
          <div className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:bg-gray-800 cursor-not-allowed">Students (Read-only)</div>
          <div className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:bg-gray-800 cursor-not-allowed">Partnerships</div>
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 mt-20 text-red-400 text-sm hover:bg-red-900/20 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0A2540]">Active Registry</h1>
            <p className="text-sm text-gray-500 font-medium">Issue, manage, and verify official academic credentials.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowBulkModal(true)}
              className="bg-white border border-[#0A2540] text-[#0A2540] px-4 py-2 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
              Bulk Import
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-[#2ECC71] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#27ae60] transition-colors flex items-center gap-2 text-sm"
            >
              <span className="text-lg">+</span> Manual Issue
            </button>
          </div>
        </div>

        {/* List Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Certificate ID</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Candidate</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Program</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {certs.map(cert => (
                <tr key={cert.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500">{cert.id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#0A2540]">{cert.candidateName}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-800">{cert.programName}</div>
                    <div className="text-[10px] text-[#2ECC71] font-black uppercase tracking-widest">{cert.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-tighter ${
                      cert.status === CertificateStatus.VERIFIED ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {cert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold space-x-3">
                    <button 
                      onClick={() => handleViewCert(cert.id)}
                      className="text-[#2ECC71] hover:underline"
                    >
                      View
                    </button>
                    <button 
                      onClick={() => handleOpenEdit(cert)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => toggleStatus(cert.id, cert.status)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      {cert.status === CertificateStatus.VERIFIED ? 'Revoke' : 'Verify'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {certs.length === 0 && (
            <div className="p-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
              </div>
              <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">No Records Found</p>
            </div>
          )}
        </div>
      </main>

      {/* Modal - Issue/Edit */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#0A2540]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-8 text-[#0A2540] flex items-center gap-3">
              <div className="w-8 h-8 bg-[#2ECC71] rounded-lg"></div>
              {editingCertId ? 'Modify Record' : 'Issue New Credential'}
            </h2>
            <form onSubmit={handleSaveCertificate} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Candidate Name</label>
                  <input 
                    type="text" 
                    required
                    value={newCert.candidateName || ''}
                    onChange={e => setNewCert({...newCert, candidateName: e.target.value})}
                    className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-[#2ECC71]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Program Name</label>
                  <input 
                    type="text" 
                    required
                    value={newCert.programName || ''}
                    onChange={e => setNewCert({...newCert, programName: e.target.value})}
                    className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-[#2ECC71]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Type</label>
                   <select 
                    value={newCert.type}
                    onChange={e => setNewCert({...newCert, type: e.target.value as any})}
                    className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none appearance-none"
                   >
                     <option value="Certification">Certification</option>
                     <option value="Internship">Internship</option>
                     <option value="Project">Project</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Duration</label>
                   <input 
                    type="text" 
                    placeholder="e.g. 6 Months"
                    required
                    value={newCert.duration || ''}
                    onChange={e => setNewCert({...newCert, duration: e.target.value})}
                    className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                   />
                 </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Key Competencies (CSV)</label>
                <input 
                  type="text" 
                  placeholder="e.g. React, Python, AWS"
                  value={skillsInput}
                  onChange={e => setSkillsInput(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-[#2ECC71]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Detailed Engagement Notes</label>
                <textarea 
                  rows={3}
                  placeholder="Official observations regarding the candidate's performance..."
                  value={newCert.projectInvolvement || ''}
                  onChange={e => setNewCert({...newCert, projectInvolvement: e.target.value})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-[#2ECC71]"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-500 font-bold"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-[#0A2540] text-white rounded-xl font-bold hover:bg-black transition-all"
                >
                  {editingCertId ? 'Update Ledger' : 'Confirm Issue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal - Bulk Upload */}
      {showBulkModal && (
        <div className="fixed inset-0 bg-[#0A2540]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-10 shadow-2xl flex flex-col max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-6 text-[#0A2540]">Institutional Bulk Processing</h2>
            
            <div className="mb-8 p-6 bg-[#2ECC71]/5 border border-[#2ECC71]/20 rounded-2xl">
              <p className="text-[10px] text-[#2ECC71] font-black mb-3 uppercase tracking-widest">Required CSV Schema:</p>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600 font-mono">
                <span>candidateName</span>
                <span>programName</span>
                <span>type</span>
                <span>duration</span>
                <span>issueDate</span>
                <span>skills</span>
              </div>
            </div>

            <div className="mb-8 flex-grow">
              <input 
                type="file" 
                accept=".csv"
                ref={fileInputRef}
                onChange={handleBulkFileChange}
                className="hidden"
              />
              {!bulkFile ? (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-gray-200 rounded-3xl p-12 hover:bg-gray-50 transition-all flex flex-col items-center gap-4 group"
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-[#2ECC71]/10 transition-colors">
                    <svg className="w-8 h-8 text-gray-300 group-hover:text-[#2ECC71]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                  </div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Select Source Data (.csv)</span>
                </button>
              ) : (
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2ECC71] rounded-lg flex items-center justify-center text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0A2540]">{bulkFile.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">{bulkPreview.length} Records Detected</p>
                    </div>
                  </div>
                  <button onClick={() => setBulkFile(null)} className="text-red-400 font-bold text-xs uppercase hover:underline">Clear</button>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={handleCloseModal}
                className="flex-1 px-4 py-4 border border-gray-200 rounded-xl text-gray-500 font-bold"
              >
                Cancel
              </button>
              <button 
                onClick={handleBulkUpload}
                disabled={bulkPreview.length === 0}
                className="flex-1 px-4 py-4 bg-[#0A2540] text-white rounded-xl font-bold hover:bg-black transition-all disabled:opacity-50"
              >
                Execute Bulk Issue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
