'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { RefreshCw, FileText, Pill, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function DoctorDashboard() {
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [medicines, setMedicines] = useState('');
  const [notes, setNotes] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [tests, setTests] = useState('');
  const [remarks, setRemarks] = useState('');
  
  const [formLoading, setFormLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'prescription' | 'report'>('prescription');
  const [successMsg, setSuccessMsg] = useState('');

  const loadQueue = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApi('/doctor/queue');
      setQueue(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const openForm = (appointmentId: string) => {
    setExpandedRow(appointmentId === expandedRow ? null : appointmentId);
    setSuccessMsg('');
    setActiveTab('prescription');
    setMedicines('');
    setNotes('');
    setDiagnosis('');
    setTests('');
    setRemarks('');
  };

  const handlePrescription = async (appointmentId: string, e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setSuccessMsg('');
    try {
      const medicinesArray = [
        { name: medicines || 'Prescription', dosage: 'As prescribed', duration: 'As prescribed' }
      ];

      await fetchApi(`/prescriptions/${appointmentId}`, {
         method: 'POST',
         body: JSON.stringify({ medicines: medicinesArray, notes })
      });
      setSuccessMsg('✓ Prescription added successfully!');
      setTimeout(() => { setSuccessMsg(''); setExpandedRow(null); }, 2000);
    } catch (err: any) {
      alert(err.message || 'Failed to add prescription');
    } finally {
      setFormLoading(false);
    }
  };

  const handleReport = async (appointmentId: string, e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setSuccessMsg('');
    try {
      await fetchApi(`/reports/${appointmentId}`, {
         method: 'POST',
         body: JSON.stringify({ diagnosis, testRecommended: tests, remarks })
      });
      setSuccessMsg('✓ Report added successfully!');
      setTimeout(() => { setSuccessMsg(''); setExpandedRow(null); }, 2000);
    } catch (err: any) {
      alert(err.message || 'Failed to add report');
    } finally {
      setFormLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    const lowStatus = status.toLowerCase().replace('_', '-');
    if (lowStatus === 'in-progress') {
      return <Clock size={20} className="text-blue-600 animate-pulse" />;
    } else if (lowStatus === 'done') {
      return <CheckCircle size={20} className="text-green-600" />;
    }
    return <AlertCircle size={20} className="text-gray-400" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Doctor Dashboard</h1>
          <p className="text-gray-600">Today's queue - write prescriptions and medical reports</p>
        </div>
        <button
          onClick={loadQueue}
          disabled={loading}
          className="flex items-center gap-2 bg-white border-2 border-gray-200 hover:border-cyan-400 text-gray-900 font-bold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 active:scale-95"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Queue
        </button>
      </div>

      {/* Queue Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 border-3 border-cyan-600/20 border-t-cyan-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading today's queue...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-red-50 border-l-4 border-red-500">
            <p className="text-red-700 font-semibold mb-2">Error loading queue</p>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        ) : queue.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle size={48} className="mx-auto text-gray-400 mb-4 opacity-50" />
            <p className="text-gray-600 font-semibold text-lg">No patients in the queue for today</p>
            <p className="text-gray-500 text-sm mt-1">Check back later or refresh the page</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {queue.map((q) => (
              <div key={q.id} className="hover:bg-cyan-50/30 transition-colors duration-200">
                {/* Queue Item */}
                <div className="p-6 flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                  <div className="flex gap-6 items-center flex-1">
                    {/* Token */}
                    <div className="flex-shrink-0">
                      <div className="font-mono text-2xl font-black text-white bg-gradient-to-br from-cyan-600 to-cyan-700 px-4 py-3 rounded-lg w-20 text-center shadow-lg">
                        {q.tokenNumber || '-'}
                      </div>
                    </div>

                    {/* Patient Info */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {q.patientName || 'Unknown Patient'}
                      </h3>
                      <div className="flex items-center gap-3">
                        {getStatusIcon(q.status)}
                        <span className={`font-bold text-sm uppercase tracking-wider ${
                          (q.status === 'in_progress' || q.status === 'in-progress') ? 'text-blue-700' :
                          q.status === 'done' ? 'text-green-700' :
                          'text-gray-600'
                        }`}>
                          {q.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => openForm(q.appointmentId)}
                    className={`flex-shrink-0 font-bold px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2 ${
                      expandedRow === q.appointmentId
                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                        : 'bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white'
                    }`}
                  >
                    <FileText size={18} />
                    {expandedRow === q.appointmentId ? 'Close' : 'Write Docs'}
                  </button>
                </div>

                {/* Expanding Form Panel */}
                {expandedRow === q.appointmentId && (
                  <div className="bg-gradient-to-b from-gray-50 to-white border-t-2 border-cyan-200 p-8 animate-slideDown">
                    {/* Tab Buttons */}
                    <div className="flex gap-2 mb-6">
                      <button
                        onClick={() => setActiveTab('prescription')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-200 ${
                          activeTab === 'prescription'
                            ? 'bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-lg'
                            : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-cyan-400'
                        }`}
                      >
                        <Pill size={20} />
                        Prescription
                      </button>
                      <button
                        onClick={() => setActiveTab('report')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-200 ${
                          activeTab === 'report'
                            ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg'
                            : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-400'
                        }`}
                      >
                        <FileText size={20} />
                        Medical Report
                      </button>
                    </div>

                    {/* Success Message */}
                    {successMsg && (
                      <div className="mb-6 p-4 bg-green-100 border-2 border-green-400 text-green-800 rounded-lg font-semibold flex items-center gap-2 animate-pulse">
                        <CheckCircle size={20} />
                        {successMsg}
                      </div>
                    )}

                    {/* Form Content */}
                    {activeTab === 'prescription' ? (
                      <form onSubmit={(e) => handlePrescription(q.appointmentId, e)} className="space-y-5 max-w-2xl">
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-3">Medicines</label>
                          <textarea
                            required
                            rows={5}
                            value={medicines}
                            onChange={(e) => setMedicines(e.target.value)}
                            placeholder="e.g. Paracetamol 500mg, 1 tablet 3 times a day&#10;Amoxicillin 250mg, 1 capsule twice daily&#10;Rest for 2-3 days"
                            className="w-full px-4 py-3 text-gray-900 border-2 border-cyan-300 rounded-lg focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 outline-none shadow-inner transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-3">Additional Notes</label>
                          <textarea
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Any additional instructions for the patient..."
                            className="w-full px-4 py-3 text-gray-900 border-2 border-cyan-300 rounded-lg focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 outline-none shadow-inner transition-all"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={formLoading}
                          className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl disabled:opacity-50 transition-all duration-200 active:scale-95 flex items-center gap-2"
                        >
                          <Pill size={20} />
                          {formLoading ? 'Saving...' : 'Save Prescription'}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={(e) => handleReport(q.appointmentId, e)} className="space-y-5 max-w-2xl">
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-3">Diagnosis</label>
                          <input
                            required
                            type="text"
                            value={diagnosis}
                            onChange={(e) => setDiagnosis(e.target.value)}
                            placeholder="e.g. Common Cold, Hypertension, etc."
                            className="w-full px-4 py-3 text-gray-900 border-2 border-purple-300 rounded-lg focus:border-purple-600 focus:ring-2 focus:ring-purple-200 outline-none shadow-inner transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-3">Tests Recommended</label>
                          <input
                            type="text"
                            value={tests}
                            onChange={(e) => setTests(e.target.value)}
                            placeholder="e.g. Blood Test, X-ray, etc."
                            className="w-full px-4 py-3 text-gray-900 border-2 border-purple-300 rounded-lg focus:border-purple-600 focus:ring-2 focus:ring-purple-200 outline-none shadow-inner transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-3">Remarks</label>
                          <textarea
                            rows={3}
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            placeholder="Additional clinical notes and recommendations..."
                            className="w-full px-4 py-3 text-gray-900 border-2 border-purple-300 rounded-lg focus:border-purple-600 focus:ring-2 focus:ring-purple-200 outline-none shadow-inner transition-all"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={formLoading}
                          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl disabled:opacity-50 transition-all duration-200 active:scale-95 flex items-center gap-2"
                        >
                          <FileText size={20} />
                          {formLoading ? 'Saving...' : 'Save Report'}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
