
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Ticket, Clock } from 'lucide-react';
import { getPublicShop, joinPublicQueue } from '../services/api';

export default function PublicShop() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [shop, setShop] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPublicShop(slug)
      .then((res) => setShop(res.data.data))
      .catch(() => setError('Shop not found or unavailable'));
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    try {
      setLoading(true);

      const response = await joinPublicQueue(slug, form);
      const token = response.data.data.token;

      navigate(`/shop/${slug}/track/${encodeURIComponent(token)}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to join queue');
    } finally {
      setLoading(false);
    }
  };

  if (!shop && !error) {
    return <div className="min-h-screen flex items-center justify-center">Loading shop...</div>;
  }

  if (error && !shop) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-7">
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

        <div className="bg-emerald-50 rounded-xl p-4 mb-6 flex gap-3">
          <Clock className="text-emerald-600 shrink-0" />
          <p className="text-sm text-emerald-800">
            Enter your details to receive your queue token.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Your name</label>
            <input
              required
              maxLength={50}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Mobile number</label>
            <input
              required
              maxLength={10}
              inputMode="numeric"
              value={form.phone}
              onChange={(e) => setForm({
                ...form,
                phone: e.target.value.replace(/\D/g, '')
              })}
              placeholder="10-digit mobile number"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white p-3 rounded-xl font-semibold"
          >
            {loading ? 'Joining queue...' : 'Join Queue'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Powered by QueueLess
        </p>
      </div>
    </div>
  );
}
