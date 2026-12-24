import { useState } from 'react';
import { X, UserPlus } from 'lucide-react';
import { addCustomer } from '../services/api';

export default function AddCustomerModal({ onClose, onAdded }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Haircut'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    try {
      setLoading(true);
      await addCustomer(form);
      onAdded();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add customer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold">Add Customer</h2>
            <p className="text-sm text-gray-400">Enter customer details</p>
          </div>
          <button onClick={onClose}>
            <X className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Customer Name</label>
            <input
              required
              maxLength={50}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter full name"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Phone Number</label>
            <input
              required
              maxLength={10}
              inputMode="numeric"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
              placeholder="10-digit mobile number"
              className="w-full mt-2 p-3 border rounded-xl outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Select Service</label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full mt-2 p-3 border rounded-xl bg-white outline-none focus:border-emerald-500"
            >
              <option>Haircut</option>
              <option>Hair Spa</option>
              <option>Shaving</option>
              <option>Other</option>
            </select>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white p-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <UserPlus size={18} />
            {loading ? 'Adding...' : 'Add to Queue'}
          </button>
        </form>
      </div>
    </div>
  );
}