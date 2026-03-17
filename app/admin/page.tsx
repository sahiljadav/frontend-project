'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { Building2, Users, Calendar, Copy, Check } from 'lucide-react';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchApi('/admin/clinic')
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCopyCode = () => {
    if (data?.code) {
      navigator.clipboard.writeText(data.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-3 border-cyan-600/20 border-t-cyan-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading clinic information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-red-700">
        <p className="font-semibold">Error loading clinic data</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Clinic</h1>
        <p className="text-gray-600">Manage your clinic settings and view key metrics</p>
      </div>

      {/* Clinic Info Card */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        <div className="p-8 md:p-10">
          {/* Clinic Name */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <Building2 size={28} className="text-cyan-600" />
              <h2 className="text-3xl font-bold text-gray-900">{data.name || 'Clinic Name'}</h2>
            </div>
            <p className="text-gray-600 text-sm">Your clinic management hub</p>
          </div>

          {/* Clinic Code Section */}
          <div className="bg-white rounded-xl p-6 mb-8 border-2 border-cyan-200">
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">Clinic Registration Code</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 bg-cyan-50 px-6 py-4 rounded-lg border-2 border-cyan-300 font-mono text-lg font-bold text-cyan-700">
                {data.code || 'CODE'}
              </div>
              <button
                onClick={handleCopyCode}
                className={`px-4 py-4 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${
                  copied
                    ? 'bg-green-600 text-white'
                    : 'bg-cyan-600 hover:bg-cyan-700 text-white hover:shadow-lg active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={20} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              📋 Share this code with patients, doctors, and receptionists so they can register and join your clinic.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Users Stat */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-cyan-400 hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-1">Total Users</p>
                  <p className="text-4xl font-bold text-gray-900">{data.userCount || 0}</p>
                  <p className="text-xs text-gray-500 mt-2">Across all roles</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Users size={24} className="text-blue-600" />
                </div>
              </div>
            </div>

            {/* Appointments Stat */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-cyan-400 hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-1">Total Appointments</p>
                  <p className="text-4xl font-bold text-gray-900">{data.appointmentCount || 0}</p>
                  <p className="text-xs text-gray-500 mt-2">All appointments</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Calendar size={24} className="text-green-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border-2 border-gray-200 rounded-xl p-8 shadow-md hover:shadow-lg hover:border-cyan-400 transition-all duration-300">
          <Users size={32} className="text-cyan-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Users</h3>
          <p className="text-gray-600 text-sm mb-6">View and manage all users in your clinic</p>
          <a
            href="/admin/users"
            className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
          >
            Go to Users
          </a>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-8 shadow-md hover:shadow-lg hover:border-cyan-400 transition-all duration-300">
          <Calendar size={32} className="text-cyan-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">View Schedule</h3>
          <p className="text-gray-600 text-sm mb-6">Check upcoming appointments and activities</p>
          <button
            disabled
            className="inline-block bg-gray-300 text-gray-500 font-bold py-3 px-6 rounded-lg cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
}
