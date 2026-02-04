
export enum CertificateStatus {
  VERIFIED = 'Verified',
  INVALID = 'Invalid',
  REVOKED = 'Revoked'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatar?: string;
}

export interface Certificate {
  id: string;
  candidateName: string;
  programName: string;
  type: 'Certification' | 'Internship' | 'Project';
  duration: string;
  issueDate: string;
  status: CertificateStatus;
  qrCode?: string;
  skillsAcquired?: string[];
  projectInvolvement?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  skills: string[];
  type: 'Course' | 'Internship';
}

export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
}
