import axiosInstance from '../lib/axios';
import {
  HeroData,
  AboutData,
  ServiceData,
  ProjectData,
  TeamMemberData,
  ReviewData,
  FaqData,
  ContactInfoData,
  MessageData,
  SettingsData,
  StatsData
} from '../types';

// ==========================================
// Public APIs
// ==========================================

export const getPublicHero = async (): Promise<HeroData> => {
  const { data } = await axiosInstance.get('/hero');
  return data.data;
};

export const getPublicAbout = async (): Promise<AboutData> => {
  const { data } = await axiosInstance.get('/about');
  return data.data;
};

export const getPublicServices = async (): Promise<ServiceData[]> => {
  const { data } = await axiosInstance.get('/services');
  return data.data;
};

export const getPublicProjects = async (): Promise<ProjectData[]> => {
  const { data } = await axiosInstance.get('/projects');
  return data.data;
};

export const getPublicTeam = async (): Promise<TeamMemberData[]> => {
  const { data } = await axiosInstance.get('/team');
  return data.data;
};

export const getPublicReviews = async (): Promise<ReviewData[]> => {
  const { data } = await axiosInstance.get('/reviews');
  return data.data;
};

export const getPublicFaqs = async (): Promise<FaqData[]> => {
  const { data } = await axiosInstance.get('/faqs');
  return data.data;
};

export const getPublicContactInfo = async (): Promise<ContactInfoData> => {
  const { data } = await axiosInstance.get('/contact-info');
  return data.data;
};

export const getPublicSettings = async (): Promise<SettingsData> => {
  const { data } = await axiosInstance.get('/settings');
  return data.data;
};

export const submitContactMessage = async (
  messageData: Omit<MessageData, '_id' | 'createdAt'>
): Promise<{ success: boolean; message: string }> => {
  const { data } = await axiosInstance.post('/messages', messageData);
  return data;
};

export const submitClientReview = async (
  formData: FormData
): Promise<{ success: boolean; data: ReviewData }> => {
  const { data } = await axiosInstance.post('/reviews', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
};

// ==========================================
// Admin APIs
// ==========================================

// Dashboard stats
export const getAdminStats = async (): Promise<StatsData> => {
  const { data } = await axiosInstance.get('/stats');
  return data.data;
};

// Hero Management
export const updateAdminHero = async (formData: FormData): Promise<HeroData> => {
  const { data } = await axiosInstance.put('/hero', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

// About Management
export const updateAdminAbout = async (formData: FormData): Promise<AboutData> => {
  const { data } = await axiosInstance.put('/about', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

// Services Management
export const getAdminServices = async (): Promise<ServiceData[]> => {
  const { data } = await axiosInstance.get('/services/admin');
  return data.data;
};

export const createAdminService = async (service: Omit<ServiceData, '_id'>): Promise<ServiceData> => {
  const { data } = await axiosInstance.post('/services', service);
  return data.data;
};

export const updateAdminService = async (id: string, service: Partial<ServiceData>): Promise<ServiceData> => {
  const { data } = await axiosInstance.put(`/services/${id}`, service);
  return data.data;
};

export const deleteAdminService = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/services/${id}`);
  return data;
};

// Projects Management
export const getAdminProjects = async (): Promise<ProjectData[]> => {
  const { data } = await axiosInstance.get('/projects/admin');
  return data.data;
};

export const createAdminProject = async (formData: FormData): Promise<ProjectData> => {
  const { data } = await axiosInstance.post('/projects', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

export const updateAdminProject = async (id: string, formData: FormData): Promise<ProjectData> => {
  const { data } = await axiosInstance.put(`/projects/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

export const deleteAdminProject = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/projects/${id}`);
  return data;
};

// Team Members Management
export const getAdminTeam = async (): Promise<TeamMemberData[]> => {
  const { data } = await axiosInstance.get('/team/admin');
  return data.data;
};

export const createAdminTeam = async (formData: FormData): Promise<TeamMemberData> => {
  const { data } = await axiosInstance.post('/team', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

export const updateAdminTeam = async (id: string, formData: FormData): Promise<TeamMemberData> => {
  const { data } = await axiosInstance.put(`/team/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data;
};

export const deleteAdminTeam = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/team/${id}`);
  return data;
};

// Reviews Management
export const getAdminReviews = async (): Promise<ReviewData[]> => {
  const { data } = await axiosInstance.get('/reviews/admin');
  return data.data;
};

export const updateAdminReviewStatus = async (
  id: string,
  status: 'pending' | 'approved' | 'hidden' | 'rejected'
): Promise<ReviewData> => {
  const { data } = await axiosInstance.put(`/reviews/${id}/status`, { status });
  return data.data;
};

export const deleteAdminReview = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/reviews/${id}`);
  return data;
};

// FAQ Management
export const getAdminFaqs = async (): Promise<FaqData[]> => {
  const { data } = await axiosInstance.get('/faqs/admin');
  return data.data;
};

export const createAdminFaq = async (faq: Omit<FaqData, '_id'>): Promise<FaqData> => {
  const { data } = await axiosInstance.post('/faqs', faq);
  return data.data;
};

export const updateAdminFaq = async (id: string, faq: Partial<FaqData>): Promise<FaqData> => {
  const { data } = await axiosInstance.put(`/faqs/${id}`, faq);
  return data.data;
};

export const deleteAdminFaq = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/faqs/${id}`);
  return data;
};

// Contact Info Management
export const updateAdminContactInfo = async (info: Partial<ContactInfoData>): Promise<ContactInfoData> => {
  const { data } = await axiosInstance.put('/contact-info', info);
  return data.data;
};

// Messages Management
export const getAdminMessages = async (): Promise<MessageData[]> => {
  const { data } = await axiosInstance.get('/messages');
  return data.data;
};

export const markAdminMessageAsRead = async (id: string): Promise<MessageData> => {
  const { data } = await axiosInstance.put(`/messages/${id}/read`);
  return data.data;
};

export const deleteAdminMessage = async (id: string): Promise<{ success: boolean }> => {
  const { data } = await axiosInstance.delete(`/messages/${id}`);
  return data;
};

// Settings Management
export const updateAdminSettings = async (settings: Partial<SettingsData>): Promise<SettingsData> => {
  const { data } = await axiosInstance.put('/settings', settings);
  return data.data;
};
