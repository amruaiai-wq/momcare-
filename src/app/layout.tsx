import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata = {
  title: 'MomCare+',
  description: 'แอปพลิเคชันดูแลสุขภาพแม่และเด็ก',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
