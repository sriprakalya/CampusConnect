'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Announcement,
  Department,
  NotificationItem,
  UserProfile,
  UserRole,
} from '@/types';
import {
  DEMO_STAFF,
  DEMO_STUDENT,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_NOTIFICATIONS,
} from '@/data/sampleData';

export interface RegisterPayload {
  name: string;
  email: string;
  role: UserRole;
  department: Department;
  studentId?: string;
  yearOfStudy?: string;
  staffId?: string;
  designation?: string;
}

export type CreateAnnouncementInput = Omit<
  Announcement,
  'id' | 'createdAt' | 'views' | 'authorId' | 'authorName' | 'authorRole'
>;

interface CampusContextValue {
  currentUser: UserProfile | null;
  login: (role: UserRole, email: string, password: string) => { success: boolean; error?: string };
  demoLogin: (role: UserRole) => void;
  register: (payload: RegisterPayload) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  announcements: Announcement[];
  createAnnouncement: (data: CreateAnnouncementInput) => Announcement;
  updateAnnouncement: (id: string, updates: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  incrementViews: (id: string) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markNotificationUnread: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadCount: number;
}

const CampusContext = createContext<CampusContextValue | undefined>(undefined);

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const login = (role: UserRole, email: string, password: string) => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      return { success: false, error: 'Please enter a valid college email address.' };
    }
    if (!password || password.trim().length < 4) {
      return { success: false, error: 'Password must be at least 4 characters.' };
    }

    if (role === 'student') {
      setCurrentUser({
        ...DEMO_STUDENT,
        email: trimmedEmail,
      });
    } else {
      setCurrentUser({
        ...DEMO_STAFF,
        email: trimmedEmail,
      });
    }
    return { success: true };
  };

  const demoLogin = (role: UserRole) => {
    setCurrentUser(role === 'student' ? DEMO_STUDENT : DEMO_STAFF);
  };

  const register = (payload: RegisterPayload) => {
    if (!payload.name.trim()) {
      return { success: false, error: 'Full name is required.' };
    }
    if (!payload.email.trim() || !payload.email.includes('@')) {
      return { success: false, error: 'Valid college email is required.' };
    }

    const newUser: UserProfile = {
      id: `${payload.role}-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      role: payload.role,
      department: payload.department,
      studentId: payload.role === 'student' ? payload.studentId || 'CS2026001' : undefined,
      yearOfStudy: payload.role === 'student' ? payload.yearOfStudy || '1st Year' : undefined,
      staffId: payload.role === 'staff' ? payload.staffId || 'FAC-2026-01' : undefined,
      designation: payload.role === 'staff' ? payload.designation || 'Faculty Member' : undefined,
      phone: '',
    };

    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const createAnnouncement = (data: CreateAnnouncementInput): Announcement => {
    const author = currentUser?.role === 'staff' ? currentUser : DEMO_STAFF;
    const newAnnouncement: Announcement = {
      ...data,
      id: `ann-${Date.now()}`,
      createdAt: new Date().toISOString(),
      views: 0,
      authorId: author.id,
      authorName: author.name,
      authorRole: author.designation || 'Faculty Member',
    };

    setAnnouncements((prev) => [newAnnouncement, ...prev]);

    if (newAnnouncement.status === 'published') {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        announcementId: newAnnouncement.id,
        title: newAnnouncement.title,
        message: `${newAnnouncement.department} published a new announcement: ${newAnnouncement.summary}`,
        department: newAnnouncement.department,
        priority: newAnnouncement.priority,
        createdAt: newAnnouncement.createdAt,
        read: false,
        type: 'new',
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }

    return newAnnouncement;
  };

  const updateAnnouncement = (id: string, updates: Partial<Announcement>) => {
    setAnnouncements((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((item) => item.id !== id));
    setNotifications((prev) => prev.filter((item) => item.announcementId !== id));
  };

  const incrementViews = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((item) => (item.id === id ? { ...item, views: item.views + 1 } : item))
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markNotificationUnread = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: false } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <CampusContext.Provider
      value={{
        currentUser,
        login,
        demoLogin,
        register,
        logout,
        updateProfile,
        announcements,
        createAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        incrementViews,
        notifications,
        markNotificationRead,
        markNotificationUnread,
        markAllNotificationsRead,
        unreadCount,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) {
    throw new Error('useCampus must be used within a CampusProvider');
  }
  return ctx;
}
