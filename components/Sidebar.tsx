'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  Home, 
  Users, 
  Calendar, 
  FileText, 
  Pill, 
  BarChart3,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ userRole }: { userRole: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems: Record<string, Array<{ href: string; label: string; icon: React.ReactNode }>> = {
    admin: [
      { href: '/admin', label: 'My Clinic', icon: <Home size={20} /> },
      { href: '/admin/users', label: 'Users', icon: <Users size={20} /> },
    ],
    patient: [
      { href: '/patient', label: 'Dashboard', icon: <Home size={20} /> },
      { href: '/patient/book', label: 'Book Appointment', icon: <Calendar size={20} /> },
      { href: '/patient/prescriptions', label: 'Prescriptions', icon: <Pill size={20} /> },
      { href: '/patient/reports', label: 'Medical Reports', icon: <FileText size={20} /> },
    ],
    doctor: [
      { href: '/doctor', label: "Today's Queue", icon: <BarChart3 size={20} /> },
      { href: '/doctor/patients', label: 'My Patients', icon: <Users size={20} /> },
    ],
    receptionist: [
      { href: '/receptionist', label: 'Queue Management', icon: <BarChart3 size={20} /> },
    ],
  };

  const items = menuItems[userRole] || [];
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-16 left-4 z-40 p-2 rounded-lg bg-white shadow-md hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gradient-to-b from-cyan-700 to-cyan-600 text-white shadow-xl transition-transform duration-300 lg:transition-none overflow-y-auto pt-20 lg:pt-0`}
      >
        <nav className="p-6 space-y-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-white/20 text-white shadow-md border-l-4 border-white'
                  : 'text-cyan-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={`transition-transform ${isActive(item.href) ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {isActive(item.href) && (
                <span className="ml-auto w-2 h-2 bg-white rounded-full"></span>
              )}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
