import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Search, Edit2, Star, Clock, Inbox as InboxIcon, Send, Archive, Trash2 } from 'lucide-react';

const emails = [
  { id: 1, sender: 'Sarah Jenkins', subject: 'Marketing Campaign Update', preview: 'Hey team, just wanted to give you a quick update on...', time: '10:42 AM', unread: true },
  { id: 2, sender: 'Michael Chang', subject: 'Q3 Financial Reports', preview: 'Attached you will find the Q3 breakdown for our department...', time: 'Yesterday', unread: false },
  { id: 3, sender: 'Stripe', subject: 'Payout initiated', preview: 'A payout of $4,250.00 is on its way to your bank account...', time: 'Oct 12', unread: false },
  { id: 4, sender: 'Acme Corp', subject: 'Re: Enterprise Plan Inquiry', preview: 'Thank you for reaching out. We would love to hop on a call...', time: 'Oct 10', unread: false },
  { id: 5, sender: 'GitHub', subject: 'Dependabot Alert', preview: 'We found a potential security vulnerability in your...', time: 'Oct 08', unread: true },
];

export function Inbox() {
  return (
    <div className="flex h-[calc(100vh-140px)] gap-6">
      <GlassCard className="w-64 shrink-0 p-4 flex flex-col gap-6">
        <button className="w-full py-2.5 bg-primary text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
          <Edit2 className="w-4 h-4" /> Compose
        </button>
        
        <div className="flex flex-col gap-1">
          <button className="flex items-center justify-between px-3 py-2 bg-primary/10 text-primary font-medium rounded-lg text-sm transition-colors">
            <div className="flex items-center gap-3"><InboxIcon className="w-4 h-4" /> Inbox</div>
            <span className="bg-primary text-white text-[10px] px-2 py-0.5 rounded-full">2</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Star className="w-4 h-4" /> Starred
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Clock className="w-4 h-4" /> Snoozed
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Send className="w-4 h-4" /> Sent
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Archive className="w-4 h-4" /> Archive
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors mt-4">
            <Trash2 className="w-4 h-4" /> Trash
          </button>
        </div>
      </GlassCard>

      <GlassCard className="flex-1 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 flex items-center gap-4">
          <div className="relative flex-1">
            <input type="text" placeholder="Search in emails..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-colors" />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {emails.map((email) => (
            <div key={email.id} className={`flex items-start gap-4 p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50/50 transition-colors ${email.unread ? 'bg-primary/[0.02]' : ''}`}>
              <div className="pt-1">
                <input type="checkbox" className="w-4 h-4 rounded text-primary border-gray-300 focus:ring-primary" />
              </div>
              <div className="flex items-center pt-1">
                <Star className={`w-4 h-4 ${email.id === 1 ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-sm truncate ${email.unread ? 'font-bold text-gray-900' : 'font-semibold text-gray-700'}`}>{email.sender}</span>
                  <span className={`text-xs ${email.unread ? 'font-bold text-primary' : 'text-gray-500'}`}>{email.time}</span>
                </div>
                <p className={`text-sm truncate ${email.unread ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{email.subject}</p>
                <p className="text-sm text-gray-500 truncate">{email.preview}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
