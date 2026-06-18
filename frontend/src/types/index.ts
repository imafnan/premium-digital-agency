export interface HeroData {
  _id?: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  imageUrl: string;
  imagePublicId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AboutData {
  _id?: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceData {
  _id?: string;
  icon: string;
  title: string;
  description: string;
  status: 'show' | 'hide';
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectData {
  _id?: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId?: string;
  category: 'Landing Page Design' | 'UI/UX Design' | 'Graphic Design' | string;
  status: 'show' | 'hide';
  createdAt?: string;
  updatedAt?: string;
}

export interface TeamMemberData {
  _id?: string;
  name: string;
  position: string;
  imageUrl: string;
  imagePublicId?: string;
  status: 'show' | 'hide';
  createdAt?: string;
  updatedAt?: string;
}

export interface ReviewData {
  _id?: string;
  clientName: string;
  companyName: string;
  position: string;
  photoUrl: string;
  photoPublicId?: string;
  reviewMessage: string;
  status: 'pending' | 'approved' | 'hidden' | 'rejected';
  createdAt?: string;
  updatedAt?: string;
}

export interface FaqData {
  _id?: string;
  question: string;
  answer: string;
  status: 'show' | 'hide';
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactInfoData {
  _id?: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  facebookLink: string;
  linkedinLink: string;
  instagramLink: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface MessageData {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SettingsData {
  _id?: string;
  siteName: string;
  logoText: string;
  aboutText: string;
  copyright: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface StatsData {
  totalServices: number;
  totalProjects: number;
  totalTeamMembers: number;
  totalReviews: number;
  pendingReviews: number;
  approvedReviews: number;
  totalMessages: number;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
}

export interface AuthState {
  token: string | null;
  admin: AdminUser | null;
  isAuthenticated: boolean;
  loading: boolean;
}
