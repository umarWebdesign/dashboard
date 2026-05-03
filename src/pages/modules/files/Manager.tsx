import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Folder, Image as ImageIcon, FileText, UploadCloud, Search, Plus, MoreVertical, SearchIcon, Filter, FolderPlus } from 'lucide-react';

const files = [
  { id: 1, name: 'Q3 Financial Report.pdf', type: 'pdf', size: '2.4 MB', date: 'Oct 14, 2023', icon: FileText, color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 2, name: 'Brand Assets', type: 'folder', size: '14 Items', date: 'Oct 10, 2023', icon: Folder, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 3, name: 'Hero Banner.png', type: 'image', size: '4.1 MB', date: 'Oct 05, 2023', icon: ImageIcon, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 4, name: 'Client Contracts', type: 'folder', size: '3 Items', date: 'Sep 28, 2023', icon: Folder, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 5, name: 'Meeting Notes.docx', type: 'doc', size: '1.2 MB', date: 'Sep 15, 2023', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
];

export function Manager() {
  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-6">
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2 shadow-sm">
            <FolderPlus className="w-4 h-4" /> New Folder
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 flex items-center gap-2">
            <UploadCloud className="w-4 h-4" /> Upload Files
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between bg-white/50 p-2 rounded-2xl border border-black/5">
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium bg-white shadow-sm border border-black/5 text-gray-900 rounded-xl">All Files</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Shared</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Recent</button>
        </div>
        <div className="flex items-center gap-2 pr-2">
          <div className="relative w-64">
             <input type="text" placeholder="Search files..." className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
             <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"><Filter className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {files.map((file) => (
          <GlassCard key={file.id} className="p-5 flex flex-col gap-4 group cursor-pointer hover:border-primary/30 transition-colors">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-2xl ${file.bg} ${file.color}`}>
                <file.icon className="w-6 h-6" />
              </div>
              <button className="text-gray-400 hover:text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 truncate" title={file.name}>{file.name}</h4>
              <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                <span>{file.size}</span>
                <span>{file.date}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
