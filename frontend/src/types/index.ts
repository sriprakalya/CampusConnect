export type UserRole = 'student' | 'staff';

export type Priority = 'very-important' | 'medium' | 'less-important';

export type AnnouncementStatus = 'published' | 'draft' | 'scheduled';

export type Department =
  | 'All Departments'
  | 'Computer Science'
  | 'Electrical Engineering'
  | 'Mechanical Engineering'
  | 'Business Administration'
  | 'Civil Engineering';

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
}

export interface DeadlineReminder {
  enabled: boolean;
  daysBefore: number;
  message?: string;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  department: Department;
  priority: Priority;
  status: AnnouncementStatus;
  authorId: string;
  authorName: string;
  authorRole: string;
  createdAt: string;
  publishDate: string;
  validUntil: string;
  deadlineReminder: DeadlineReminder;
  attachments: Attachment[];
  views: number;
}

export interface NotificationItem {
  id: string;
  announcementId: string;
  title: string;
  message: string;
  department: Department;
  priority: Priority;
  createdAt: string;
  read: boolean;
  type: 'new' | 'reminder' | 'update';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
  studentId?: string;
  yearOfStudy?: string;
  staffId?: string;
  designation?: string;
  phone?: string;
}
