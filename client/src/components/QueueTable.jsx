import { Check, Trash2, Play } from 'lucide-react';
import { updateStatus, deleteCustomer } from '../services/api';

export default function QueueTable({ customers, onRefresh }) {
  const handleStatus = async (customer, status) => {
    try {
      await updateStatus(customer._id, status);
      onRefresh();
    } catch (error) {
      alert(error.response?.data?.message || 'Status update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;

    try {
      await deleteCustomer(id);
      onRefresh();
    } catch (error) {
      alert(error.response?.data?.message || 'Delete failed');
    }
  };

  const statusStyle = {
    Waiting: 'bg-amber-50 text-amber-700',
    Serving: 'bg-blue-50 text-blue-700',
    Completed: 'bg-emerald-50 text-emerald-700'
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div className="p-5 border-b">
        <h3 className="font-bold text-gray-800">Customer Queue</h3>
        <p className="text-xs text-gray-400 mt-1">
          Manage your current customers
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[650px]">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-4">Token</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Service</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer._id} className="border-t border-gray-100">
                <td className="p-4 font-bold text-emerald-600">
                  {customer.token}
                </td>

                <td className="p-4">
                  <p className="font-semibold text-gray-800">{customer.name}</p>
                  <p className="text-xs text-gray-400">{customer.phone}</p>
                </td>

                <td className="p-4 text-gray-600">{customer.service}</td>

                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle[customer.status]}`}>
                    {customer.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {customer.status === 'Waiting' && (
                      <button
                        title="Start serving"
                        onClick={() => handleStatus(customer, 'Serving')}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                      >
                        <Play size={16} />
                      </button>
                    )}

                    {customer.status === 'Serving' && (
                      <button
                        title="Complete"
                        onClick={() => handleStatus(customer, 'Completed')}
                        className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100"
                      >
                        <Check size={16} />
                      </button>
                    )}

                    <button
                      title="Delete"
                      onClick={() => handleDelete(customer._id)}
                      className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {customers.length === 0 && (
              <tr>
                <td colSpan="5" className="p-10 text-center text-gray-400">
                  No customers in the queue. Add your first customer!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}