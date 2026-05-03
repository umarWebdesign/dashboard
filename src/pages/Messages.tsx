import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Search, MoreHorizontal, ArrowUpRight, ArrowRight } from 'lucide-react';

const conversations = [
  { id: 1, name: 'Design Team Sync', message: 'I updated the Figma file.', time: '10:42 AM', unread: 3, avatar: 'D' },
  { id: 2, name: 'Alice Cooper', message: 'Thanks for the quick response!', time: 'Yesterday', unread: 0, avatar: 'A' },
  { id: 3, name: 'Engineering Daily', message: 'Deployment successful. ✅', time: 'Yesterday', unread: 1, avatar: 'E' },
  { id: 4, name: 'Bob Singer', message: 'Can we push the meeting to 3PM?', time: 'Tuesday', unread: 0, avatar: 'B' },
  { id: 5, name: 'Marketing Campaign Q3', message: 'Assets are ready for review.', time: 'Monday', unread: 0, avatar: 'M' },
];

export function Messages() {
  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)] min-h-[500px]">
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 h-full">
        <GlassCard className="p-4 shrink-0" delay={0.1}>
          <div className="relative">
            <Search className="w-4 h-4 text-black/40 absolute left-3 top-3" />
            <input type="text" placeholder="Search messages..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl pl-9 pr-4 py-2.5 text-sm text-black focus:outline-none focus:ring-1 focus:ring-primary/50" />
          </div>
        </GlassCard>
        <GlassCard className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1" delay={0.2}>
          {conversations.map((c, i) => (
            <div key={c.id} className={`p-3 rounded-xl flex items-center justify-between cursor-pointer transition-colors ${i === 0 ? 'bg-black/[0.05] border border-black/[0.08]' : 'hover:bg-black/[0.03] border border-transparent'}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-black/[0.1] to-black/[0.03] flex items-center justify-center font-bold text-black shrink-0 relative">
                  {c.avatar}
                  {c.unread > 0 && <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-background" />}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold text-black/90 truncate">{c.name}</p>
                  <p className={`text-xs truncate ${c.unread > 0 ? 'text-black font-medium' : 'text-black/50'}`}>{c.message}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                <span className="text-[10px] text-black/40 font-mono">{c.time}</span>
                {c.unread > 0 && <span className="text-[10px] bg-primary text-black px-1.5 py-0.5 rounded-md font-bold">{c.unread}</span>}
              </div>
            </div>
          ))}
        </GlassCard>
      </div>

      <GlassCard className="col-span-12 lg:col-span-8 flex flex-col" delay={0.3}>
        <div className="p-5 border-b border-black/[0.08] flex justify-between items-center bg-black/[0.03] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-secondary/40 to-primary/40 flex items-center justify-center font-bold text-black border border-black/[0.08]">
              D
            </div>
            <div>
              <h3 className="text-black font-semibold">Design Team Sync</h3>
              <p className="text-xs text-black/40 font-mono flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-success" /> 4 online</p>
            </div>
          </div>
          <button className="p-2 hover:bg-black/[0.05] rounded-lg text-black/50 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-black/[0.05] shrink-0" />
            <div className="bg-black/[0.03] border border-black/[0.08] rounded-2xl rounded-tl-sm p-4 text-sm text-black/80 max-w-[80%]">
              Hey everyone, the final assets for the dashboard are ready. Please review them when you have a chance.
            </div>
          </div>
          <div className="flex gap-4 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary shrink-0" />
            <div className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-sm p-4 text-sm text-black shadow-[0_0_15px_rgba(10,132,255,0.15)] max-w-[80%]">
              Awesome, I'll take a look now and integrate them into the frontend. I updated the Figma file as well.
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-black/[0.08] shrink-0">
          <div className="relative">
            <input type="text" placeholder="Type your message..." className="w-full bg-black/[0.03] border border-black/[0.08] rounded-xl pl-4 pr-12 py-3 text-sm text-black focus:outline-none focus:ring-1 focus:ring-primary/50" />
            <button className="absolute right-2 top-2 p-1.5 bg-primary hover:bg-primary/90 rounded-lg text-black transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
