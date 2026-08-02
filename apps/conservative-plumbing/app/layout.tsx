import './globals.css'; import type { Metadata } from 'next';
export const metadata:Metadata={title:'Conservative Plumbing & Electrical | Sandy Springs, GA',description:'Residential plumbing, electrical repair, and emergency service in Sandy Springs, GA.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
