'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === '/login' || pathname === '/';
  const [userRole, setUserRole] = useState<string>('');

  useEffect(() => {
    const u = Cookies.get('user');
    if (u) {
      try {
        const userData = JSON.parse(u);
        setUserRole(userData.role?.toLowerCase() || '');
      } catch (e) { }
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isLogin && <Navbar />}
      <div className="flex flex-1">
        {!isLogin && userRole && <Sidebar userRole={userRole} />}
        <main className="flex-1 w-full overflow-auto">
          <div className="p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
