
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Ticket, Clock, Users } from 'lucide-react';
import { getPublicShop, joinPublicQueue } from '../services/api';

export default function PublicShop() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [shop, setShop] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load shop details and refresh waiting count
  useEffect(() => {
    let active = true;

    const loadShop = async () => {
      try {
        const response = await getPublicShop(slug);

        if (active) {
          setShop(response.data.data);
          setError('');
        }
      } catch {
        if (active) {
          setError('Shop not found or unavailable');
        }
      }
    };

    loadShop();

    const interval = setInterval(loadShop, 10000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    try {
      setLoading(true);

      const response = await joinPublicQueue(slug, {
        name: form.name.trim(),
        phone: form.phone
      });

      const token = response.data.data.token;

      navigate(
        `/shop/${slug}/track/${encodeURIComponent(token)}`
      );
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to join queue'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!shop && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading shop...
      </div>
    );
  }

  if (!shop && error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-7">

        {/* Shop Header */}
        <div className="text-center mb-7">
          <div className="inline-flex bg-emerald-100 p-4 rounded-2xl mb-4">
            <Ticket size={32} className="text-emerald-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            {shop.shopName}
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Join the queue without waiting in line.
          </p>
        </div>

        {/* Current Waiting Count */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-white p-3 rounded-xl">
              <Users size={24} className="text-emerald-600" />
            </div>

            <div>
              <p className="text-sm text-emerald-800 font-medium">
                Current Waiting
              </p>

              <h2 className="text-3xl font-bold text-emerald-700">
                {shop.waitingCount}
                <span className="text-sm font-medium ml-2">
                  customers
                </span>
              </h2>
            </div>
          </div>

          <p className="text-xs text-emerald-700 mt-3 flex items-center gap-2">
            <Clock size={14} />
            Automatically updates every 10 seconds
          </p>
        </div>

        {/* Join Queue Form */}
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-800">
            Join the Queue
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Enter your details to get your queue token.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">
              Your Name
            </label>

            <input
              required
              maxLength={50}
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Enter your name"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Mobile Number
            </label>

            <input
              required
              type="tel"
              maxLength={10}
              inputMode="numeric"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value.replace(/\D/g, '')
                })
              }
              placeholder="10-digit mobile number"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white p-3 rounded-xl font-semibold"
          >
            {loading ? 'Joining queue...' : 'Join Queue'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          No login required
        </p>

        <p className="text-center text-xs text-gray-400 mt-2">
          Powered by QueueLess
        </p>
      </div>
    </div>
  );
}
