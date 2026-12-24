import { useEffect, useState } from 'react';
import {
  Users, Clock, CheckCircle, Activity,
  Plus, RefreshCw
} from 'lucide-react';

import StatCard from '../components/StatCard';
import QueueTable from '../components/QueueTable';
import AddCustomerModal from '../components/AddCustomerModal';
import { getCustomers, updateStatus } from '../services/api';

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCustomers = async () => {
    try {
      setError('');
      const response = await getCustomers();
      setCustomers(response.data.data);
    } catch (err) {
      setError('Unable to connect to server. Please check backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
    const interval = setInterval(fetchCustomers, 15000);
    return () => clearInterval(interval);
  }, []);

  const waiting = customers.filter(c => c.status === 'Waiting').length;
  const serving = customers.filter(c => c.status === 'Serving').length;
  const completed = customers.filter(c => c.status === 'Completed').length;

  const callNext = async () => {
    try {
      const current = customers.find(c => c.status === 'Serving');
      const next = customers.find(c => c.status === 'Waiting');

      if (!next) {
        alert('No waiting customers!');
        return;
      }

      if (current) {
        await updateStatus(current._id, 'Completed');
      }

      await updateStatus(next._id, 'Serving');
      await fetchCustomers();
    } catch (err) {
      alert('Unable to call next customer');
      fetchCustomers();
    }
  };

  return (
    <div className="p-5 md:p-8 max-w-7xl mx-auto">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Here's what's happening with your queue today.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={fetchCustomers}
            className="border bg-white p-3 rounded-xl text-gray-600 hover:bg-gray-50"
            title="Refresh"
          >
            <RefreshCw size={18} />
          </button>

          <button
            onClick={callNext}
            className="bg-blue-600 text-white px-4 py-3 rounded-xl font-medium hover:bg-blue-700"
          >
            Call Next
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="bg-emerald-500 text-white px-4 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-emerald-600"
          >
            <Plus size={18} /> Add Customer
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-5">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard title="Total Customers" value={customers.length} icon={Users} color="bg-blue-50 text-blue-600" />
        <StatCard title="Waiting" value={waiting} icon={Clock} color="bg-amber-50 text-amber-600" />
        <StatCard title="Serving Now" value={serving} icon={Activity} color="bg-indigo-50 text-indigo-600" />
        <StatCard title="Completed" value={completed} icon={CheckCircle} color="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="mb-8 bg-[#111827] text-white p-6 rounded-2xl flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <p className="text-gray-400 text-sm">Currently waiting</p>
          <h2 className="text-3xl font-bold mt-2">
            {waiting} <span className="text-base font-normal text-gray-400">customers</span>
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Queue status refreshes every 15 seconds.
          </p>
        </div>

        <div className="self-start bg-white/10 p-4 rounded-xl">
          <Clock size={30} className="text-emerald-400" />
        </div>
      </div>

      {loading ? (
        <div className="text-center p-12 text-gray-400">Loading queue...</div>
      ) : (
        <QueueTable customers={customers} onRefresh={fetchCustomers} />
      )}

      {showModal && (
        <AddCustomerModal
          onClose={() => setShowModal(false)}
          onAdded={fetchCustomers}
        />
      )}
    </div>
  );
}