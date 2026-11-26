export interface OrganizationProfile {
  name: string;
  fullName: string;
  acronym: string;
  faculty: string;
  university: string;
  studyProgram: string;
  establishedYear: number;
  email: string;
  phone: string;
  address: string;
  description: string;
  logoUrl: string;
  bannerUrl: string;
  isPublished: boolean;
  updatedAt?: string;
}

export interface SocialMedia {
  instagram: string;
  linkedin: string;
  youtube: string;
  github: string;
}

export interface Period {
  id: string;
  name: string;
  cabinetName: string;
  leader: string;
  viceLeader: string;
  status: 'active' | 'archived';
  vision: string;
  missions: string[];
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface StructureMember {
  id: string;
  name: string;
  nim?: string;
  position: string;
  division: string;
  periodId: string;
  photoUrl: string;
  jobDescription?: string;
  contact?: string;
  order: number;
  isActive: boolean;
}

// PRD 27.6: Program Kerja berfokus pada progres pelaksanaan, TANPA elemen anggaran/dana
export interface WorkProgram {
  id: string;
  name: string;
  description: string;
  purpose: string;
  division: string;
  personInCharge: string;
  periodId: string;
  startDate: string;
  endDate: string;
  location: string;
  posterUrl: string;
  status: 'Draft' | 'Direncanakan' | 'Berlangsung' | 'Selesai' | 'Dibatalkan';
  progressPercent: number;
  isPublic: boolean;
  documentationNotes?: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Seminar' | 'Webinar' | 'Workshop' | 'Internal' | 'Pengabdian' | 'Kompetisi' | 'Lainnya';
  startDate: string;
  endDate: string;
  location: string;
  division: string;
  description: string;
  programId?: string;
  isPublic: boolean;
  status: 'Mendatang' | 'Berlangsung' | 'Selesai';
  posterUrl?: string;
}

// PRD 27.7: Galeri mendukung status Draft/Published/Archived dan order
export interface GalleryItem {
  id: string;
  title: string;
  album: string;
  description: string;
  date: string;
  category: string;
  periodId: string;
  imageUrl: string;
  status?: 'Draft' | 'Published' | 'Archived';
  order?: number;
  isPublic: boolean;
}

export interface IncomingLetter {
  id: string;
  letterNumber: string;
  sender: string;
  letterDate: string;
  receivedDate: string;
  subject: string;
  destination: string;
  category: string;
  fileUrl?: string;
  status: 'Diterima' | 'Diproses' | 'Selesai' | 'Diarsipkan';
  notes?: string;
}

export interface OutgoingLetter {
  id: string;
  letterNumber: string;
  date: string;
  recipient: string;
  subject: string;
  personInCharge: string;
  template: string;
  fileUrl?: string;
  status: string;
  notes?: string;
}

export interface AttendanceSession {
  id: string;
  title: string;
  eventName: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  qrToken: string;
  isActive: boolean;
  totalAttendees: number;
  attendees?: AttendanceRecord[];
}

// PRD 27.2: Koreksi status presensi tercatat
export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentName: string;
  nim: string;
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Tidak Hadir';
  timestamp: string;
  notes?: string;
  correctedBy?: string;
  correctedAt?: string;
  correctionReason?: string;
}

export interface FinancialTransaction {
  id: string;
  date: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  description: string;
  programId?: string;
  proofUrl?: string;
  createdBy: string;
  status: 'ACTIVE' | 'VOID';
  timestamp: string;
  voidReason?: string;
  voidedBy?: string;
}

export interface FinancialOverview {
  balances: {
    initialBalance: number;
    totalIncome: number;
    totalExpense: number;
    currentBalance: number;
    lastUpdated: string;
  };
  categories: {
    income: string[];
    expense: string[];
  };
  transactions: FinancialTransaction[];
  expenseByCategory: Record<string, number>;
  incomeByCategory: Record<string, number>;
}

export interface MeetingNote {
  id: string;
  meetingName: string;
  date: string;
  time: string;
  attendeesCount: number;
  agenda: string;
  notes: string;
  decisions: string;
  followUp: string;
  fileUrl?: string;
}

export interface ArchiveDocument {
  id: string;
  title: string;
  category: string;
  periodId: string;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: string;
  fileSize: string;
}

export interface UserAccount {
  id: string;
  email: string;
  fullName: string;
  role: 'ADMIN' | 'SEKRETARIS' | 'BENDAHARA';
  isActive: boolean;
  lastLogin?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  role: string;
  action: string;
  module: string;
  dataId: string;
  timestamp: string;
  summary: string;
}
