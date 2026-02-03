import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

            <div className="flex-1 flex flex-col transition-all duration-300">
                <Header toggleSidebar={toggleSidebar} />

                <main className="flex-1 overflow-x-hidden p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
