import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { FileText, Download, Calendar, Filter, FileSpreadsheet, FileBox, Play, Clock, MoreVertical, Search, FileBarChart } from 'lucide-react';

const recentReports = [
  { id: 1, name: 'Q1 Financial Summary', type: 'PDF', date: 'Today, 9:41 AM', size: '2.4 MB' },
  { id: 2, name: 'User Growth Analytics', type: 'CSV', date: 'Yesterday, 4:20 PM', size: '845 KB' },
  { id: 3, name: 'Churn Analysis Report', type: 'PDF', date: 'Apr 24, 2026', size: '1.1 MB' },
  { id: 4, name: 'Marketing Campaign ROI', type: 'XLSX', date: 'Apr 20, 2026', size: '4.8 MB' },
];

export function Reports() {
  return (
    <div className="flex flex-col gap-8">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
         <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-black/40 absolute left-3 top-2.5" />
              <input type="text" placeholder="Search reports..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl pl-9 pr-4 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-primary/50" />
            </div>
            <button className="px-3 py-2 bg-black/[0.03] border border-black/[0.08] rounded-xl text-sm font-medium hover:bg-black/[0.05] transition-colors text-black whitespace-nowrap flex items-center gap-2">
               <Filter className="w-4 h-4" /> Filter
            </button>
         </div>
         <button className="px-5 py-2.5 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 text-black rounded-xl text-sm font-semibold transition-all">
            + Generate Report
         </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Templates Section */}
        <div className="col-span-12">
          <h2 className="text-lg font-semibold text-black mb-4">Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6 cursor-pointer group hover:bg-black/[0.03] transition-colors" delay={0.1}>
              <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileBarChart className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-black font-semibold text-lg mb-2">Executive Summary</h3>
              <p className="text-black/50 text-sm leading-relaxed mb-6">High-level overview of key metrics, revenue, and growth designed for stakeholders.</p>
              <button className="w-full bg-black/[0.03] border border-black/[0.08] group-hover:bg-primary group-hover:border-primary text-black rounded-lg py-2.5 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                <Play className="w-4 h-4" /> Run Template
              </button>
            </GlassCard>
            
            <GlassCard className="p-6 cursor-pointer group hover:bg-black/[0.03] transition-colors" delay={0.2}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileSpreadsheet className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-black font-semibold text-lg mb-2">Raw Data Export</h3>
              <p className="text-black/50 text-sm leading-relaxed mb-6">Complete tabular data dump of all users, transactions, and custom events for analysis.</p>
              <button className="w-full bg-black/[0.03] border border-black/[0.08] group-hover:bg-primary group-hover:border-primary text-black rounded-lg py-2.5 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                <Play className="w-4 h-4" /> Run Template
              </button>
            </GlassCard>

            <GlassCard className="p-6 cursor-pointer group hover:bg-black/[0.03] transition-colors" delay={0.3}>
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileBox className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-black font-semibold text-lg mb-2">Cohorts & Retention</h3>
              <p className="text-black/50 text-sm leading-relaxed mb-6">Detailed breakdown of user retention over time mapped by monthly signup cohorts.</p>
              <button className="w-full bg-black/[0.03] border border-black/[0.08] group-hover:bg-primary group-hover:border-primary text-black rounded-lg py-2.5 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                <Play className="w-4 h-4" /> Run Template
              </button>
            </GlassCard>
          </div>
        </div>

        {/* Scheduled & Recent */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-black">Recent Downloads</h2>
          <GlassCard className="p-0 overflow-hidden" delay={0.4}>
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead>
                    <tr className="text-black/40 border-b border-black/[0.08] text-xs uppercase tracking-wider bg-black/[0.03]">
                      <th className="py-3 px-6 font-medium">Report Name</th>
                      <th className="py-3 px-6 font-medium">Format</th>
                      <th className="py-3 px-6 font-medium">Date Generated</th>
                      <th className="py-3 px-6 font-medium text-right">Size</th>
                      <th className="py-3 px-6"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReports.map(report => (
                      <tr key={report.id} className="border-b border-black/[0.04] hover:bg-black/[0.03] transition-colors group">
                        <td className="py-4 px-6 text-black font-medium flex items-center gap-3">
                           {report.type === 'PDF' ? <FileText className="w-4 h-4 text-secondary" /> : <FileSpreadsheet className="w-4 h-4 text-success" />}
                           {report.name}
                        </td>
                        <td className="py-4 px-6">
                           <span className="bg-black/[0.05] border border-black/[0.08] text-black/70 px-2 py-0.5 rounded textxs font-mono">{report.type}</span>
                        </td>
                        <td className="py-4 px-6 text-black/50 text-xs font-mono">{report.date}</td>
                        <td className="py-4 px-6 text-black/50 text-right text-xs font-mono">{report.size}</td>
                        <td className="py-4 px-6 text-right">
                           <button className="p-1.5 hover:bg-black/[0.05] rounded-lg text-black/50 transition-colors opacity-0 group-hover:opacity-100">
                             <Download className="w-4 h-4" />
                           </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </GlassCard>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-black">Scheduled Reports</h2>
          <GlassCard className="p-6 flex flex-col gap-4" delay={0.5}>
            <div className="flex gap-4 p-3 bg-black/[0.03] border border-black/[0.08] rounded-xl items-start">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                 <Clock className="w-4 h-4 text-primary" />
               </div>
               <div className="flex-1">
                 <h4 className="text-sm font-semibold text-black mb-1">Weekly Digest</h4>
                 <p className="text-xs text-black/50 mb-2">Sent every Monday at 9:00 AM</p>
                 <div className="flex items-center gap-1.5">
                   <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-secondary to-primary flex justify-center items-center text-[8px] font-bold text-black border border-black/10">U</div>
                   <div className="w-5 h-5 rounded-full -ml-3 bg-gradient-to-tr from-primary to-success flex justify-center items-center text-[8px] font-bold text-black border border-black/10">A</div>
                   <span className="text-[10px] text-black/40 ml-1">+2 others</span>
                 </div>
               </div>
               <button className="p-1.5 hover:bg-black/[0.05] rounded-lg text-black/50"><MoreVertical className="w-4 h-4"/></button>
            </div>
            
            <div className="flex gap-4 p-3 bg-black/[0.03] border border-black/[0.08] rounded-xl items-start">
               <div className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center shrink-0 mt-0.5">
                 <Calendar className="w-4 h-4 text-black/50" />
               </div>
               <div className="flex-1">
                 <h4 className="text-sm font-semibold text-black mb-1">Monthly Billing Sync</h4>
                 <p className="text-xs text-black/50 mb-2">Sent 1st of every month</p>
                 <div className="flex items-center gap-1.5">
                   <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-accent to-primary flex justify-center items-center text-[8px] font-bold text-black border border-black/10">F</div>
                 </div>
               </div>
               <button className="p-1.5 hover:bg-black/[0.05] rounded-lg text-black/50"><MoreVertical className="w-4 h-4"/></button>
            </div>

            <button className="w-full mt-2 py-2 border border-dashed border-black/10 rounded-xl text-xs font-medium text-black/50 hover:text-black hover:bg-black/[0.03] hover:border-white/40 transition-colors">
              + New Schedule
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
