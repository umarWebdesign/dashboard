import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronDown, ChevronUp, MoreHorizontal, Filter, Download, Plus } from 'lucide-react';
import { GlassCard } from './GlassCard';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchable?: boolean;
  title?: string;
  actions?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({ 
  columns, 
  data, 
  searchable = true,
  title = "Data Table",
  actions
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc'|'desc' } | null>(null);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredData = data.filter(item => {
    if (!searchTerm) return true;
    return Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <GlassCard className="flex flex-col overflow-hidden">
      <div className="p-5 border-b border-black/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/40">
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{data.length} total entries</p>
        </div>
        
        <div className="flex items-center gap-3">
          {searchable && (
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white/60 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all w-full sm:w-64 shadow-sm"
              />
            </div>
          )}
          <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-white hover:shadow-sm transition-all bg-white/50">
            <Filter className="w-4 h-4" />
          </button>
          {actions}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-black/[0.04]">
              <th className="px-6 py-4 w-12 object-contain">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary/30" />
              </th>
              {columns.map((col, i) => (
                <th 
                  key={i}
                  className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100/50 transition-colors"
                  onClick={() => col.sortable !== false && handleSort(col.key as string)}
                >
                  <div className="flex items-center gap-2">
                    {col.header}
                    {col.sortable !== false && (
                      <div className="flex flex-col">
                        <ChevronUp className={`w-3 h-3 -mb-1 ${sortConfig?.key === col.key && sortConfig.direction === 'asc' ? 'text-primary' : 'text-gray-300'}`} />
                        <ChevronDown className={`w-3 h-3 ${sortConfig?.key === col.key && sortConfig.direction === 'desc' ? 'text-primary' : 'text-gray-300'}`} />
                      </div>
                    )}
                  </div>
                </th>
              ))}
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04]">
            {sortedData.map((row, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={i}
                className="hover:bg-white/60 transition-colors group"
              >
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                </td>
                {columns.map((col, j) => (
                  <td key={j} className="px-6 py-4 text-sm text-gray-700">
                    {col.render ? col.render(row) : row[col.key as keyof T]}
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <button className="p-1 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        
        {sortedData.length === 0 && (
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-gray-400" />
            </div>
            <h4 className="text-gray-900 font-medium mb-1">No results found</h4>
            <p className="text-gray-500 text-sm max-w-sm">We couldn't find anything matching "{searchTerm}". Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-black/[0.04] bg-white/40 flex items-center justify-between text-sm text-gray-500">
        <div>Showing {sortedData.length > 0 ? 1 : 0} to {sortedData.length} of {data.length} entries</div>
        <div className="flex gap-1">
          <button className="px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 transition-colors" disabled>Previous</button>
          <button className="px-3 py-1 rounded-md bg-primary text-white shadow-sm shadow-primary/20 hover:bg-primary/90 transition-colors">1</button>
          <button className="px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors" >2</button>
          <button className="px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors" >3</button>
          <button className="px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">Next</button>
        </div>
      </div>
    </GlassCard>
  );
}
