
export interface FormData {
  name: string;
  phone: string;
  email: string;
  schoolName: string;
  message: string;
  studentCount: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
