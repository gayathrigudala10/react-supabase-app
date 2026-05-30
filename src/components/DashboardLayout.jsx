import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import useScrollTop from '../context/useScrollTop';

export default function DashboardLayout() {
  useScrollTop();

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 sm:pt-20">
        <div className="container-custom py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
