'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { format } from 'date-fns';
import Link from 'next/link';
import { Calendar, Pill, FileText, Plus, Clock, CheckCircle, AlertCircle, SkipForward } from 'lucide-react';

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi('/appointments/my')
      .then((data) => setAppointments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'skipped':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-3 border-cyan-600/20 border-t-cyan-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading your appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-red-700">
        <p className="font-semibold">Error loading appointments</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Patient Dashboard</h1>
        <p className="text-gray-600">Manage your appointments and medical information</p>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/patient/book"
          className="group bg-gradient-to-br from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium opacity-90 mb-1">Quick Action</p>
              <h3 className="font-bold text-lg">Book Appointment</h3>
            </div>
            <Plus size={24} className="opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
        </Link>

        <Link
          href="/patient"
          className="group bg-white border-2 border-gray-200 hover:border-cyan-400 hover:shadow-lg p-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Manage</p>
              <h3 className="font-bold text-lg text-gray-900">My Appointments</h3>
            </div>
            <Calendar size={24} className="text-cyan-600" />
          </div>
        </Link>

        <Link
          href="/patient/prescriptions"
          className="group bg-white border-2 border-gray-200 hover:border-cyan-400 hover:shadow-lg p-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">View</p>
              <h3 className="font-bold text-lg text-gray-900">Prescriptions</h3>
            </div>
            <Pill size={24} className="text-cyan-600" />
          </div>
        </Link>

        <Link
          href="/patient/reports"
          className="group bg-white border-2 border-gray-200 hover:border-cyan-400 hover:shadow-lg p-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Access</p>
              <h3 className="font-bold text-lg text-gray-900">Medical Reports</h3>
            </div>
            <FileText size={24} className="text-cyan-600" />
          </div>
        </Link>
      </div>

      {/* Appointments List */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Appointments</h2>
        
        {appointments.length === 0 ? (
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200 rounded-xl p-12 text-center">
            <Calendar size={48} className="mx-auto text-cyan-600 mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments yet</h3>
            <p className="text-gray-600 mb-6">Book your first appointment to get started</p>
            <Link
              href="/patient/book"
              className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
            >
              Book an Appointment
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((app) => (
              <Link
                key={app.id}
                href={`/patient/appointments/${app.id}`}
                className="group bg-white border-2 border-gray-200 hover:border-cyan-400 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="p-6">
                  {/* Header with Date and Status */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Appointment Date</p>
                      <h3 className="text-xl font-bold text-gray-900">
                        {app.appointmentDate ? format(new Date(app.appointmentDate), 'MMM dd, yyyy') : 'Unknown Date'}
                      </h3>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm border ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      <span>{app.status.replace('_', ' ').toUpperCase()}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Slot Time:</span>
                      <span className="font-semibold text-gray-900">{app.timeSlot || 'Any Time'}</span>
                    </div>
                    {app.tokenNumber && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Token:</span>
                        <span className="font-mono font-bold text-cyan-700 bg-cyan-50 px-2 py-1 rounded">{app.tokenNumber}</span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4 border-t border-gray-100">
                    <span className="text-sm font-bold text-cyan-600 group-hover:text-cyan-700 flex items-center gap-2">
                      View Details
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
