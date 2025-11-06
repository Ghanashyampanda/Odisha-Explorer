'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { ChatWidget } from '@/components/chat-widget';
import { useLocationStore } from '@/hooks/use-location-store';
import { useEffect } from 'react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const fetchLocation = useLocationStore((state) => state.fetchLocation);

  useEffect(() => {
    fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-50">
          <AppSidebar />
        </aside>

        <main className="flex-1 md:pl-64">
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-50">
        <nav className="flex justify-around items-center h-16 px-2">
          <AppSidebar isMobile />
        </nav>
      </footer>
       {/* Reserve space for footer */}
       <div className="md:hidden h-16"></div>
       <ChatWidget />
    </div>
  );
}
