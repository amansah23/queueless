
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Users, Ticket, RefreshCw } from 'lucide-react';
import { trackCustomer } from '../services/api';

export default function PublicTrack() {
  const { slug, token } = useParams();

  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadStatus = useCallback(async () => {
    try {
      setError('');

      const response = await trackCustomer(slug, token);
      setCustomer(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load token'
      );
    } finally {
      setLoading(false);
    }
  }, [slug, token]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const statusColors = {
    Waiting: 'text-amber-700 bg-amber-50',
    Serving: 'text-blue-700 bg-blue-50',
    Completed: 'text-emerald-700 bg-emerald-50'
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading your token...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-5">
      <div className="w-full max-w-lg bg-white border rounded-2xl shadow-sm p-7">

        <div className="text-center mb-7">
          <div className="inline-flex bg-emerald-100 p-4 rounded-2xl mb-4">
            <Ticket size={32} className="text-emerald-600" />
          </div>

          <p className="text-gray-500 text-sm">
            {customer.shopName}
          </p>

          <h1 className="text-2xl font-bold mt-1">
            Your Queue Status
          </h1>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-400 text-sm">Your Token</p>

            <h2 className="text-3xl font-bold mt-1">
              {customer.token}
            </h2>
          </div>

          <span className={`px-3 py-2 rounded-full text-xs font-semibold ${statusColors[customer.status] || ''}`}>
            {customer.status}
          </span>
        </div>

        <div className="border-t my-6" />

        <h3 className="font-semibold text-lg">
          {customer.name}
        </h3>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-50 p-4 rounded-xl">
            <Users className="text-blue-500 mb-2" />

            <p className="text-2xl font-bold">
              {customer.peopleAhead}
            </p>

            <p className="text-xs text-gray-400">
              People ahead
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <Clock className="text-emerald-500 mb-2" />

            <p className="text-2xl font-bold">
              {customer.status === 'Completed'
                ? 'Done'
                : `${customer.estimatedWait} min`}
            </p>

            <p className="text-xs text-gray-400">
              Estimated wait
            </p>
          </div>
        </div>

        {customer.status === 'Serving' && (
          <div className="mt-5 bg-blue-50 text-blue-700 p-4 rounded-xl text-sm">
            It's your turn! Please proceed to the service counter.
          </div>
        )}

        {customer.status === 'Completed' && (
          <div className="mt-5 bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm">
            Your service is complete. Thank you!
          </div>
        )}

        <button
          onClick={loadStatus}
          className="w-full mt-6 border rounded-xl p-3 flex items-center justify-center gap-2 text-gray-600 hover:bg-gray-50"
        >
          <RefreshCw size={17} />
          Refresh Status
        </button>

        <p className="text-center text-xs text-gray-400 mt-5">
          Powered by QueueLess
        </p>
      </div>
    </div>
  );
}
