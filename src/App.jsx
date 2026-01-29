import React, { useState, useEffect } from 'react';
import { 
  FileText, PieChart, Bell, Filter, Download, 
  Search, Clock, Database, Loader2, AlertCircle,
  TrendingUp, Calendar
} from 'lucide-react';

/** * REPORTS API SERVICE LAYER */
const API_BASE_URL = 'http://localhost:5000/api/reports';

const apiService = {
  getAuditLogs: () => fetch(`${API_BASE_URL}/logs`).then(res => res.json()),
  getNotifications: () => fetch(`${API_BASE_URL}/notifications`).then(res => res.json()),
  exportReport: (type) => fetch(`${API_BASE_URL}/export/${type}`).then(res => res.blob()),
};

export default function App() {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [logsData, notifyData] = await Promise.all([
          apiService.getAuditLogs().catch(() => [
            { id: 1, action: 'Payroll Processed', user: 'Admin-01', time: '2 hours ago', detail: 'Marketing Dept • 12 Employees' },
            { id: 2, action: 'Salary Revision', user: 'HR-Lead', time: '4 hours ago', detail: 'Employee ID: NEX-402' },
            { id: 3, action: 'Bulk Upload', user: 'Admin-01', time: '1 day ago', detail: 'Attendance records for May' }
          ]),
          apiService.getNotifications().catch(() => [
            { id: 'n1', title: 'TDS Returns Pending', msg: 'Deadline for Q4 approaching', type: 'critical' },
            { id: 'n2', title: 'PF Returns Filed', msg: 'Verification successful for 1308 records', type: 'success' }
          ])
        ]);
        setLogs(logsData);
        setNotifications(notifyData);
      } catch (err) {
        setError("Failed to sync reports.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F7FE] p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Reports & Insights</h1>
            <p className="text-sm text-gray-400 mt-1">Audit trails and system notification center</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white border border-gray-100 p-2.5 rounded-xl text-gray-400 hover:text-[#4F85F6] shadow-sm"><Filter size={20}/></button>
            <button className="bg-[#4F85F6] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-100 flex items-center gap-2 hover:bg-[#3b6edb]">
              <Download size={18}/> Bulk Export
            </button>
          </div>
        </header>

        {loading && (
          <div className="flex flex-col items-center py-12 text-[#4F85F6]">
            <Loader2 className="animate-spin mb-2" size={32} />
            <span className="text-xs font-bold uppercase tracking-widest">Generating Audit View...</span>
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Audit Logs */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-50 shadow-sm overflow-hidden">
                <div className="p-4 bg-[#F8FAFC] border-b border-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest px-6 flex justify-between">
                  <span>System Audit Logs</span>
                  <span className="text-[#4F85F6] cursor-pointer hover:underline">View All Logs</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {logs.map(log => (
                    <div key={log.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 text-[#4F85F6] rounded-xl group-hover:bg-white transition-all"><Database size={20}/></div>
                        <div>
                          <p className="text-sm font-bold text-gray-800">{log.action}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">{log.user} • {log.time} • {log.detail}</p>
                        </div>
                      </div>
                      <button className="text-gray-300 hover:text-gray-600"><Download size={18}/></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notifications & Quick Reports */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-50 shadow-sm">
                <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Bell size={14} className="text-red-500"/> Activity Alerts
                </h3>
                <div className="space-y-4">
                  {notifications.map(n => (
                    <div key={n.id} className={`p-4 rounded-xl border-l-4 ${n.type === 'critical' ? 'bg-red-50 border-red-500 text-red-700' : 'bg-green-50 border-green-50 text-green-700'}`}>
                      <p className="text-xs font-bold">{n.title}</p>
                      <p className="text-[10px] mt-1 opacity-80">{n.msg}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#4F85F6] p-6 rounded-2xl text-white shadow-lg shadow-blue-100">
                <h3 className="font-bold text-sm uppercase tracking-widest opacity-80 mb-4">Statutory Report Hub</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-xs bg-white/10 p-2 rounded hover:bg-white/20 cursor-pointer border border-white/10 transition-colors">
                    <span className="flex items-center gap-2 font-bold"><FileText size={14}/> PF Returns - May</span>
                    <Download size={12} />
                  </div>
                  <div className="flex justify-between items-center text-xs bg-white/10 p-2 rounded hover:bg-white/20 cursor-pointer border border-white/10 transition-colors">
                    <span className="flex items-center gap-2 font-bold"><FileText size={14}/> ESI Monthly Return</span>
                    <Download size={12} />
                  </div>
                </div>
                <button className="w-full bg-white text-[#4F85F6] py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 shadow-sm">Custom Report Builder</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}