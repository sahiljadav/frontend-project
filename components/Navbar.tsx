'use client';

import { usePathname, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { LogOut, Stethoscope } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const u = Cookies.get('user');
    if (u) {
      try {
        setUser(JSON.parse(u));
      } catch (e) { }
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('user');
    router.push('/login');
  };

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-40 bg-gradient-to-r from-cyan-700 via-cyan-600 to-cyan-700 text-white shadow-xl border-b border-cyan-800/20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 group hover:bg-white/20 transition-colors">
              <Stethoscope size={22} className="text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight hidden sm:block">Clinic Queue</span>
            {user.clinicName && (
              <span className="text-cyan-100 text-sm ml-2 font-medium hidden md:inline">{user.clinicName}</span>
            )}
            <span className="bg-white/20 hover:bg-white/30 text-white text-xs px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm transition-colors">
              {user.role}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1 text-sm font-medium">
              {user.role === 'admin' && (
                <>
                  <a href="/admin" className={`px-3 py-2 rounded-md transition-all ${pathname === '/admin' ? 'bg-white/20' : 'hover:bg-white/10'}`}>My Clinic</a>
                  <a href="/admin/users" className={`px-3 py-2 rounded-md transition-all ${pathname === '/admin/users' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Users</a>
                </>
              )}
              {user.role === 'patient' && (
                <>
                  <a href="/patient" className={`px-3 py-2 rounded-md transition-all ${pathname === '/patient' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Dashboard</a>
                  <a href="/patient/book" className={`px-3 py-2 rounded-md transition-all ${pathname === '/patient/book' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Book Apt.</a>
                  <a href="/patient/prescriptions" className={`px-3 py-2 rounded-md transition-all ${pathname === '/patient/prescriptions' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Rx</a>
                  <a href="/patient/reports" className={`px-3 py-2 rounded-md transition-all ${pathname === '/patient/reports' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Reports</a>
                </>
              )}
              {user.role === 'receptionist' && (
                <a href="/receptionist" className={`px-3 py-2 rounded-md transition-all ${pathname === '/receptionist' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Queue Mgmt.</a>
              )}
              {user.role === 'doctor' && (
                <>
                  <a href="/doctor" className={`px-3 py-2 rounded-md transition-all ${pathname === '/doctor' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Queue</a>
                  <a href="/doctor/patients" className={`px-3 py-2 rounded-md transition-all ${pathname === '/doctor/patients' ? 'bg-white/20' : 'hover:bg-white/10'}`}>Patients</a>
                </>
              )}
            </div>

            {/* Logout Button */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all border border-white/10 hover:border-white/30"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-2xl py-2 text-gray-800">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors flex items-center gap-2 font-medium"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
