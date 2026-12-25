import { useState } from 'react';
import { Search, Clock, Users, Ticket, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackCustomer } from '../services/api';

export default function TrackQueue() {
  const [token, setToken] = useState('');
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!token.trim()) return;

    setLoading(true);
    setError('');
    setCustomer(null);

    try {
      const shop = JSON.parse(localStorage.getItem('shop') || 'null');
      const response = await trackCustomer(shop.slug, token.trim());
      setCustomer(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to find token');
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    Waiting: 'text-amber-600 bg-amber-50',
    Serving: 'text-blue-600 bg-blue-50',
    Completed: 'text-emerald-600 bg-emerald-50'
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-5">
      <div className="w-full max-w-lg">

        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-8 text-sm">
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="text-center mb-8">
          <div className="inline-flex bg-emerald-100 p-4 rounded-2xl mb-4">
            <Ticket size={32} className="text-emerald-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Track Your Queue
          </h1>

          <p className="text-gray-400 mt-2">
            Enter your token number to check your waiting status.
          </p>
        </div>

        <form onSubmit={handleSearch} className="bg-white border rounded-2xl p-3 flex gap-2 shadow-sm">
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter token e.g. Q-001"
            className="flex-1 outline-none px-3 min-w-0"
          />

          <button
            disabled={loading}
            className="bg-emerald-500 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-emerald-600 disabled:opacity-50"
          >
            <Search size={18} />
            {loading ? 'Searching' : 'Track'}
          </button>
        </form>

        {error && (
          <div className="mt-5 bg-red-50 text-red-600 p-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        {customer && (
          <div className="bg-white border rounded-2xl p-7 mt-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">Your Token</p>
                <h2 className="text-4xl font-bold text-gray-800 mt-1">
                  {customer.token}
                </h2>
              </div>

              <span className={`px-3 py-2 rounded-full text-xs font-semibold ${statusColors[customer.status]}`}>
                {customer.status}
              </span>
            </div>

            <div className="border-t my-6" />

            <h3 className="font-semibold text-gray-800 text-lg">
              {customer.name}
            </h3>
            <p className="text-gray-400 text-sm">{customer.service}</p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <Users className="text-blue-500 mb-2" size={22} />
                <p className="text-2xl font-bold">{customer.peopleAhead ?? 0}</p>
                <p className="text-xs text-gray-400">People ahead</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <Clock className="text-emerald-500 mb-2" size={22} />
                <p className="text-2xl font-bold">
                  {customer.status === 'Completed'
                    ? 'Done'
                    : `${customer.estimatedWait ?? 0} min`}
                </p>
                <p className="text-xs text-gray-400">Estimated wait</p>
              </div>
            </div>

            {customer.status === 'Serving' && (
              <div className="mt-5 bg-blue-50 text-blue-700 p-4 rounded-xl text-sm">
                It's your turn! Please proceed to the service counter.
              </div>
            )}

            {customer.status === 'Completed' && (
              <div className="mt-5 bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm">
                Your service has been completed. Thank you!
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}