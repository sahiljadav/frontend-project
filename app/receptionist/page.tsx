'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { Calendar, CheckCircle, Clock, AlertCircle, SkipForward } from 'lucide-react';

export default function ReceptionistDashboard() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadQueue = async (fetchDate: string) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApi(`/queue?date=${fetchDate}`);
      setQueue(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue(date);
  }, [date]);

  const updateStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      await fetchApi(`/queue/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
      await loadQueue(date);
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusIcon = (status: string) => {
    const lowStatus = status.toLowerCase().replace('_', '-');
    switch (lowStatus) {
      case 'done':
        return <CheckCircle size={18} className="text-green-600" />;
      case 'in-progress':
        return <Clock size={18} className="text-blue-600 animate-pulse" />;
      case 'skipped':
        return <SkipForward size={18} className="text-red-600" />;
      default:
        return <AlertCircle size={18} className="text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    const lowStatus = status.toLowerCase().replace('_', '-');
    switch (lowStatus) {
      case 'done':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'skipped':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getButtonColor = (status: string) => {
    const lowStatus = status.toLowerCase().replace('_', '-');
    switch (lowStatus) {
      case 'waiting':
        return {
          inProgress: 'bg-blue-600 hover:bg-blue-700 text-white',
          skip: 'bg-red-600 hover:bg-red-700 text-white'
        };
      case 'in-progress':
        return {
          done: 'bg-green-600 hover:bg-green-700 text-white'
        };
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Queue Management</h1>
        <p className="text-gray-600">Manage patient queue and update appointment status</p>
      </div>

      {/* Date Selector Card */}
      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-2 border-cyan-200 rounded-xl p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar size={24} className="text-cyan-600" />
            <label className="text-sm font-bold text-gray-900">Select Date:</label>
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-6 py-3 text-gray-900 border-2 border-cyan-400 rounded-lg focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 outline-none bg-white font-medium font-bold shadow-sm hover:shadow-md transition-all"
          />
          <p className="text-sm text-gray-600 font-medium">
            {new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* TV Display Section */}
      <div className="bg-white border-2 border-gray-200 rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 px-8 py-6 border-b-4 border-cyan-800">
          <h2 className="text-2xl font-bold text-white">📺 TV Display Queue</h2>
        </div>

        <div className="p-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-3 border-cyan-600/20 border-t-cyan-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading queue...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-50 rounded-lg border-2 border-red-200">
              <p className="text-red-700 font-semibold">{error}</p>
            </div>
          ) : queue.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle size={48} className="mx-auto text-gray-400 mb-4 opacity-50" />
              <p className="text-gray-600 font-semibold">No appointments for this date</p>
            </div>
          ) : (
            <div className="space-y-3">
              {queue.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center gap-6 p-5 bg-gradient-to-r from-gray-50 to-white border-2 border-gray-200 rounded-lg hover:border-cyan-400 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex-shrink-0 text-4xl font-black text-white bg-gradient-to-br from-cyan-600 to-cyan-700 px-6 py-4 rounded-lg w-24 text-center shadow-lg">
                    {q.tokenNumber || '-'}
                  </div>
                  <div className="flex-1">
                    <p className="text-xl font-bold text-gray-900">
                      {q.appointment?.patient ? q.appointment.patient.name : 'Unknown Patient'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {q.appointment ? `Slot: ${q.appointment.timeSlot}` : 'No time slot'}
                    </p>
                  </div>
                  <div className={`px-4 py-3 rounded-lg font-bold text-sm flex items-center gap-2 border-2 ${getStatusColor(q.status)}`}>
                    {getStatusIcon(q.status)}
                    {q.status.replace('_', ' ').toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Queue Management Table */}
      <div className="bg-white border-2 border-gray-200 rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-8 py-6 border-b-4 border-purple-800">
          <h2 className="text-2xl font-bold text-white">⚙️ Queue Management Controls</h2>
          <p className="text-purple-100 text-sm mt-2">Update patient status for {date}</p>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center">
              <div className="w-12 h-12 border-3 border-cyan-600/20 border-t-cyan-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading queue...</p>
            </div>
          ) : error ? (
            <div className="p-8 bg-red-50 border-t-4 border-red-500">
              <p className="text-red-700 font-semibold">{error}</p>
            </div>
          ) : queue.length === 0 ? (
            <div className="p-12 text-center">
              <AlertCircle size={48} className="mx-auto text-gray-400 mb-4 opacity-50" />
              <p className="text-gray-600 font-semibold">No appointments found for this date</p>
            </div>
          ) : (
            <table className="w-full text-left hover:bg-gray-50 transition-colors">
              <thead>
                <tr className="bg-gradient-to-r from-purple-50 to-purple-100 border-b-2 border-purple-300">
                  <th className="py-4 px-6 font-bold text-purple-900 text-sm uppercase tracking-wider">Token #</th>
                  <th className="py-4 px-6 font-bold text-purple-900 text-sm uppercase tracking-wider">Patient Name</th>
                  <th className="py-4 px-6 font-bold text-purple-900 text-sm uppercase tracking-wider">Time Slot</th>
                  <th className="py-4 px-6 font-bold text-purple-900 text-sm uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 font-bold text-purple-900 text-sm uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {queue.map((q) => {
                  const buttonColors = getButtonColor(q.status);
                  return (
                    <tr
                      key={q.id}
                      className="hover:bg-cyan-50 transition-colors duration-200 group"
                    >
                      <td className="py-5 px-6 font-mono text-lg font-black text-cyan-700 bg-cyan-50/50 group-hover:bg-cyan-100 rounded-lg">
                        {q.tokenNumber || '-'}
                      </td>
                      <td className="py-5 px-6 text-gray-900 font-bold">
                        {q.appointment?.patient ? q.appointment.patient.name : 'Unknown'}
                      </td>
                      <td className="py-5 px-6 text-gray-600 text-sm font-medium">
                        {q.appointment ? q.appointment.timeSlot : '-'}
                      </td>
                      <td className="py-5 px-6">
                        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm border-2 ${getStatusColor(q.status)}`}>
                          {getStatusIcon(q.status)}
                          {q.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-right">
                        {q.status === 'waiting' && buttonColors ? (
                          <div className="flex gap-3 justify-end flex-wrap">
                            <button
                              onClick={() => updateStatus(q.id, 'in-progress')}
                              disabled={updatingId !== null}
                              className={`${buttonColors.inProgress} px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:shadow-lg active:scale-95 disabled:opacity-50`}
                            >
                              {updatingId === q.id ? '...' : 'In Progress'}
                            </button>
                            <button
                              onClick={() => updateStatus(q.id, 'skipped')}
                              disabled={updatingId !== null}
                              className={`${buttonColors.skip} px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:shadow-lg active:scale-95 disabled:opacity-50`}
                            >
                              {updatingId === q.id ? '...' : 'Skip'}
                            </button>
                          </div>
                        ) : (q.status === 'in_progress' || q.status === 'in-progress') && buttonColors?.done ? (
                          <button
                            onClick={() => updateStatus(q.id, 'done')}
                            disabled={updatingId !== null}
                            className={`${buttonColors.done} px-6 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:shadow-lg active:scale-95 disabled:opacity-50`}
                          >
                            {updatingId === q.id ? '...' : 'Mark Done'}
                          </button>
                        ) : (
                          <span className="text-gray-400 text-xs font-semibold uppercase">No actions</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
