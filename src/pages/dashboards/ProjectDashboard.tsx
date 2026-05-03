import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Plus, ArrowUpRight, Video, Calendar as CalendarIcon, Play, Square, MoreHorizontal } from 'lucide-react';

export function ProjectDashboard() {
  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div></div>
        <div className="flex items-center gap-3">
          <button className="bg-primary text-white px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">
            <Plus className="w-4 h-4" /> Add Project
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-50 transition-colors">
            Import Data
          </button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <GlassCard className="p-5 flex flex-col gap-1 relative overflow-hidden bg-gradient-to-br from-[#12573B] to-[#0A3825] text-white border-0 h-40">
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl translate-x-10 -translate-y-10"></div>
          <div className="flex justify-between items-start z-10 w-full">
            <span className="text-white/80 font-medium">Total Projects</span>
            <button className="w-6 h-6 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5 text-primary stroke-[3]" />
            </button>
          </div>
          <div className="text-5xl font-bold mt-2 z-10">24</div>
          <div className="flex items-center gap-2 mt-auto pt-4 z-10 w-full">
            <div className="w-5 h-5 rounded bg-white/20 flex items-center justify-center text-[10px] font-bold">↗</div>
            <span className="text-[11px] text-white/80">Increased from last month</span>
          </div>
        </GlassCard>

        <StatCard title="Ended Projects" value="10" change="Increased from last month" />
        <StatCard title="Running Projects" value="12" change="Increased from last month" />
        <StatCard title="Pending Project" value="2" change="On Discuss" noIncreaseIcon />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column (Analytics & Team) */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Project Analytics */}
            <GlassCard className="p-6 pb-2 min-h-[300px] flex flex-col justify-between">
              <h3 className="font-bold text-gray-900 mb-6">Project Analytics</h3>
              <div className="flex items-end justify-between h-36 gap-2 mt-auto px-2">
                {[
                  { day: 'S', h1: 40, h2: 30, active: false },
                  { day: 'M', h1: 50, h2: 40, active: true },
                  { day: 'T', h1: 30, h2: 20, active: false },
                  { day: 'W', h1: 90, h2: 60, active: true },
                  { day: 'T', h1: 60, h2: 40, active: false },
                  { day: 'F', h1: 50, h2: 30, active: false },
                  { day: 'S', h1: 40, h2: 25, active: false },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 w-full h-full justify-end">
                    <div className="relative w-full max-w-[32px] flex justify-center items-end bg-transparent rounded-full h-[90%]">
                      <div 
                        className={`absolute bottom-0 w-full rounded-2xl transition-all duration-500 overflow-hidden ${item.active ? 'bg-[#12573B]' : 'bg-transparent'}`} 
                        style={{ height: `${item.h1}%` }}
                      >
                         {/* Stripe overlay for inactive */}
                         {!item.active && (
                           <div className="absolute inset-0 opacity-40 border-2 border-gray-200 rounded-2xl" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, #e5e7eb 4px, #e5e7eb 6px)' }}></div>
                         )}
                      </div>
                      <div 
                        className={`absolute bottom-0 w-[90%] rounded-2xl transition-all duration-500 ${item.active ? 'bg-accent' : 'bg-transparent'}`} 
                        style={{ height: `${item.h2}%` }}
                      ></div>
                      {item.active && <div className="absolute -top-6 text-[10px] font-bold text-gray-500">{item.h1}%</div>}
                    </div>
                    <span className="text-xs font-semibold text-gray-400">{item.day}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Reminders */}
            <GlassCard className="p-6 flex flex-col min-h-[300px] justify-between">
              <div>
                <h3 className="font-bold text-gray-900 mb-6">Reminders</h3>
                <div className="mt-2 text-primary/10">
                  <h4 className="text-2xl font-bold text-gray-900 leading-tight">Meeting with Arc Company</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                     <CalendarIcon className="w-4 h-4" /> Time: 10:00 am - 04:00 pm
                  </div>
                </div>
              </div>
              <button className="w-full bg-[#12573B] text-white py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#12573B]/90 transition-colors shadow-lg shadow-primary/20">
                <Video className="w-4 h-4" /> Start Meeting
              </button>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Team Collaboration */}
            <GlassCard className="p-6 min-h-[320px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-gray-900">Team Collaboration</h3>
                <button className="px-3 py-1 bg-white rounded-full border border-gray-200 flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50">
                  <Plus className="w-3 h-3" /> Add Member
                </button>
              </div>
              <div className="flex flex-col gap-5 border-l-2 border-gray-100 pl-4 py-2">
                <TeamMember name="Alexandra Deff" role="Working on Github Project Repository" status="Completed" statusText="text-emerald-600" img="https://i.pravatar.cc/100?img=1" />
                <TeamMember name="Edwin Adenike" role="Working on Integrate User Authentication System" status="In Progress" statusText="text-primary" img="https://i.pravatar.cc/100?img=11" />
                <TeamMember name="Isaac Oluwatemilorun" role="Working on Develop Search and Filter Functionality" status="Pending" statusText="text-rose-500" img="https://i.pravatar.cc/100?img=12" />
                <TeamMember name="David Okhodi" role="Working on Responsive Layout for Homepage" status="In Progress" statusText="text-primary" img="https://i.pravatar.cc/100?img=15" />
              </div>
            </GlassCard>

            {/* Project Progress */}
            <GlassCard className="p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[320px]">
               <h3 className="font-bold text-gray-900 w-full absolute top-6 left-6">Project Progress</h3>
               
               <div className="relative w-[180px] h-[90px] overflow-hidden mt-6">
                 {/* Semi-circle base hidden */}
                 <div className="absolute top-0 left-0 w-[180px] h-[180px] rounded-full border-[28px] border-gray-100 box-border border-b-transparent border-l-transparent -rotate-45 opacity-0"></div>
                 
                 {/* Pending stripe portion */}
                 <div className="absolute top-0 left-0 w-[180px] h-[180px] rounded-full border-[28px] border-gray-200 box-border border-b-transparent border-l-transparent -rotate-45" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)', WebkitMask: 'radial-gradient(transparent 58px, #000 59px)' }}></div>
                 
                 {/* Completed portion */}
                 <div className="absolute top-0 left-0 w-[180px] h-[180px] rounded-full border-[28px] border-[#12573B] box-border border-b-transparent border-l-transparent -rotate-45" style={{ strokeDasharray: '0 300', clipPath: 'polygon(0 0, 100% 0, 100% 70%, 0 70%)' }}></div>
                 
                 <div className="absolute bottom-0 left-0 w-full flex flex-col items-center justify-end pb-2">
                    <span className="text-4xl font-bold text-gray-900">41%</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Project Ended</span>
                 </div>
               </div>

               <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 w-full justify-center absolute bottom-6">
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#12573B]"></div> Completed</div>
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-gray-900"></div> In Progress</div>
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full border-2 border-gray-300"></div> Pending</div>
               </div>
            </GlassCard>
            
          </div>
        </div>

        {/* Right Column (Projects & Tracker) */}
        <div className="flex flex-col gap-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-gray-900">Project</h3>
              <button className="px-3 py-1 bg-white rounded-full border border-gray-200 flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50">
                <Plus className="w-3 h-3" /> New
              </button>
            </div>
            
            <div className="flex flex-col gap-6">
              <ProjectListItem iconText="///" iconColor="bg-blue-100 text-blue-600" title="Develop API Endpoints" date="Due Date: Oct 24, 2024" />
              <ProjectListItem icon="square" iconColor="bg-emerald-100 text-emerald-600" title="Onboarding Flow" date="Due Date: Oct 20, 2024" />
              <ProjectListItem icon="dots" iconColor="bg-green-100 text-green-600" title="Build Dashboard" date="Due Date: Nov 12, 2024" />
              <ProjectListItem icon="pie" iconColor="bg-amber-100 text-amber-600" title="Optimize Page Load" date="Due Date: Oct 5, 2024" />
              <ProjectListItem icon="triangles" iconColor="bg-rose-100 text-rose-600" title="Cross-Browser Testing" date="Due Date: Dec 1, 2024" />
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-[#0E422C] text-white relative overflow-hidden border-0 flex flex-col justify-between min-h-[160px]">
             {/* Wavy background effect via pure CSS pattern simulation */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle at 100% 0%, transparent 20%, rgba(255,255,255,0.1) 21%, transparent 22%), radial-gradient(circle at 100% 0%, transparent 40%, rgba(34, 197, 94, 0.2) 41%, transparent 42%), radial-gradient(circle at 100% 0%, transparent 60%, rgba(255,255,255,0.1) 61%, transparent 62%), radial-gradient(circle at 100% 0%, transparent 80%, rgba(34, 197, 94, 0.2) 81%, transparent 82%)', backgroundSize: '150% 150%', backgroundPosition: 'center center' }}></div>
             
             <h3 className="font-semibold text-white/90 z-10 text-sm">Time Tracker</h3>
             
             <div className="flex items-center justify-between z-10 w-full mt-4">
               <div className="text-[32px] sm:text-[40px] font-bold tracking-wider leading-none">01:24:08</div>
               <div className="flex items-center gap-1.5 sm:gap-3">
                 <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-lg hover:bg-gray-100 transition-colors shrink-0">
                   <div className="flex gap-1">
                     <div className="w-1 h-3 bg-[#12573B] rounded-sm"></div>
                     <div className="w-1 h-3 bg-[#12573B] rounded-sm"></div>
                   </div>
                 </button>
                 <button className="w-10 h-10 rounded-full bg-red-500/90 flex items-center justify-center text-white shadow-lg hover:bg-red-500 transition-colors shrink-0">
                   <Square className="w-3 h-3 fill-white stroke-none" />
                 </button>
               </div>
             </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, change, noIncreaseIcon = false }) {
  return (
    <GlassCard className="p-5 flex flex-col gap-1 relative overflow-hidden h-40">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50/50 rounded-full blur-xl translate-x-10 -translate-y-10"></div>
      <div className="flex justify-between items-start z-10 w-full">
        <span className="text-gray-900 font-bold tracking-tight text-lg">{title}</span>
        <button className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
          <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
        </button>
      </div>
      <div className="text-5xl font-bold mt-2 text-gray-900 z-10">{value}</div>
      <div className="flex items-center gap-2 mt-auto pt-4 z-10 w-full">
        {!noIncreaseIcon ? (
          <div className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 font-bold">↗</div>
        ) : (
          <div className="w-5 h-5 rounded bg-white border border-gray-100 flex items-center justify-center text-[10px] text-gray-400 font-bold">-</div>
        )}
        <span className="text-[11px] text-gray-500 font-medium">{change}</span>
      </div>
    </GlassCard>
  );
}

function TeamMember({ name, role, status, statusText, img }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between group gap-2 sm:gap-0 relative">
      <div className="absolute -left-[21px] top-4 w-2 h-2 rounded-full bg-white border-2 border-gray-200 group-hover:border-primary transition-colors"></div>
      <div className="flex items-center gap-3">
        <img src={img} className="w-8 h-8 rounded-full bg-gray-200 object-cover shrink-0" alt={name} />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-gray-900">{name}</span>
          <span className="text-[11px] text-gray-500 truncate sm:max-w-xs">{role}</span>
        </div>
      </div>
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-sm bg-gray-50 ${statusText}`}>
        {status}
      </span>
    </div>
  );
}

function ProjectListItem({ icon, iconText, iconColor, title, date }) {
  // Simple geometric icon representations to match the image
  let renderIcon = null;
  if (iconText) {
     renderIcon = <span className="font-black italic text-lg tracking-tighter mix-blend-multiply">{iconText}</span>;
  } else if (icon === 'square') {
     renderIcon = <div className="w-3 h-3 bg-current rounded-sm rotate-45 mix-blend-multiply"></div>;
  } else if (icon === 'dots') {
     renderIcon = <div className="grid grid-cols-2 gap-0.5 mix-blend-multiply"><div className="w-1.5 h-1.5 rounded-full bg-current"></div><div className="w-1.5 h-1.5 rounded-full bg-current"></div><div className="w-1.5 h-1.5 rounded-full bg-current"></div><div className="w-1.5 h-1.5 rounded-full bg-current"></div></div>;
  } else if (icon === 'pie') {
     renderIcon = <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent mix-blend-multiply"></div>;
  } else if (icon === 'triangles') {
     renderIcon = <div className="flex space-x-[-4px] mix-blend-multiply"><div className="w-2 h-2 rounded-full bg-current"></div><div className="w-2 h-2 rounded-full bg-current"></div><div className="w-2 h-2 rounded-full bg-current"></div></div>;
  }

  return (
    <div className="flex items-center justify-between group cursor-pointer border-b border-gray-50 pb-4 last:pb-0 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${iconColor}`}>
          {renderIcon}
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-gray-900 group-hover:text-primary transition-colors">{title}</span>
          <span className="text-[10px] text-gray-400 font-medium">{date}</span>
        </div>
      </div>
      <MoreHorizontal className="w-4 h-4 text-gray-300 group-hover:text-gray-500" />
    </div>
  );
}
