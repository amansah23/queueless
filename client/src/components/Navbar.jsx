import { Bell, Store } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-100 px-5 md:px-8 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Overview
        </h2>
        <p className="text-xs text-gray-400">
          Manage your customer queue
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-gray-500" />

        <div className="flex items-center gap-2">
          <div className="bg-emerald-100 p-2 rounded-full">
            <Store size={18} className="text-emerald-600" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">My Business</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}