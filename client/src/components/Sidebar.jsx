import { LayoutDashboard, Users, Ticket, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { QrCode } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Track Queue', path: '/track', icon: Ticket },
    { name: 'My Shop QR', path: '/my-shop', icon: QrCode }
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#111827] text-white p-6 hidden md:flex flex-col">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-emerald-500 p-2 rounded-xl">
          <Clock size={23} />
        </div>
        <h1 className="text-2xl font-bold">QueueLess</h1>
      </div>

      <p className="text-gray-500 text-xs font-semibold mb-4">
        WORKSPACE
      </p>

      <nav className="space-y-2">
        {links.map(({ name, path, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-3 p-3 rounded-xl transition ${
              location.pathname === path
                ? 'bg-emerald-500 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <Icon size={19} />
            {name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto bg-gray-800 p-4 rounded-xl">
        <p className="text-sm font-semibold">Queue Management</p>
        <p className="text-xs text-gray-400 mt-1">
          Simple. Smart. Organized.
        </p>
      </div>
    </aside>
  );
}