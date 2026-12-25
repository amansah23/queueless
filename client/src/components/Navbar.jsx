
import { Bell, Store, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const shop = JSON.parse(localStorage.getItem('shop') || 'null');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('shop');
    navigate('/login');
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 px-5 md:px-8 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Overview</h2>
        <p className="text-xs text-gray-400">Manage your customer queue</p>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-gray-500" />

        <div className="flex items-center gap-2">
          <div className="bg-emerald-100 p-2 rounded-full">
            <Store size={18} className="text-emerald-600" />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">
              {shop?.shopName || 'My Shop'}
            </p>
            <p className="text-xs text-gray-400">
              {user?.name || 'Shop Owner'}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          title="Logout"
          className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
        </button>
      </div>
    </header>
  );
}
