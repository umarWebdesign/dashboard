import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Save, User, Mail, Globe, Lock, Bell, Camera } from 'lucide-react';
import { Toggle } from '../../../components/ui/Toggle';

export function General() {
  const [loading, setLoading] = useState(false);
  const [toggles, setToggles] = useState({ publicProfile: true, availableForHire: false });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="max-w-4xl flex flex-col gap-8 pb-10">
      <div></div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-1">
          <button className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary font-medium rounded-lg text-sm transition-colors">
            <User className="w-4 h-4" /> Profile Info
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Lock className="w-4 h-4" /> Password
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 font-medium rounded-lg text-sm transition-colors">
            <Globe className="w-4 h-4" /> Regional
          </button>
        </div>

        <GlassCard className="flex-1 p-8 flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Profile Picture</h3>
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary/30 to-primary/10 flex items-center justify-center text-primary text-2xl font-bold border-4 border-white shadow-sm overflow-hidden">
                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex gap-3 mb-2">
                    <button className="px-4 py-1.5 bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                      Upload
                    </button>
                    <button className="px-4 py-1.5 text-rose-600 text-sm font-medium rounded-lg hover:bg-rose-50 transition-colors">
                      Remove
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">Recommended size: 400x400px. Standard formats (JPG, PNG).</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" defaultValue="John" className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" defaultValue="Doe" className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all" />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="relative">
                    <input type="email" defaultValue="hello@example.com" className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all" />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Short Bio</label>
                  <textarea rows={3} defaultValue="Product Designer based in San Francisco." className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all resize-none" />
                </div>
              </div>
            </div>

            <div>
               <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Preferences</h3>
               <div className="flex flex-col gap-4">
                 <Toggle 
                   checked={toggles.publicProfile} 
                   onChange={(c) => setToggles({...toggles, publicProfile: c})}
                   label="Public Profile"
                   description="Allow search engines to index your profile"
                 />
                 <Toggle 
                   checked={toggles.availableForHire} 
                   onChange={(c) => setToggles({...toggles, availableForHire: c})}
                   label="Available for Hire"
                   description="Show recruiters that you are open to opportunities"
                 />
               </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
             <button 
               onClick={handleSave}
               className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all"
             >
               {loading ? <span className="animate-pulse">Saving...</span> : <><Save className="w-4 h-4"/> Save Changes</>}
             </button>
          </div>
        </GlassCard>
      </div>

    </div>
  );
}
