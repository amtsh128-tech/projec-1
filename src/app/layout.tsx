import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'TaskFlow — Your work, in flow', description: 'A calmer way to plan, focus, and get things done.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
