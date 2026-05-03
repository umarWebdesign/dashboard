import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Modal } from '../../components/ui/Modal';
import { Toggle } from '../../components/ui/Toggle';
import { Tabs } from '../../components/ui/Tabs';
import { Bell, CreditCard, User, UploadCloud } from 'lucide-react';

export function ComponentLibrary() {
  const [modalOpen, setModalOpen] = useState(false);
  const [toggles, setToggles] = useState({ t1: true, t2: false, t3: true });

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Modals & Dialogs */}
        <GlassCard className="p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Modals & Dialogs</h3>
            <p className="text-sm text-gray-500 mb-6">Interactive overlay windows for tasks and confirmations.</p>
            
            <button 
              onClick={() => setModalOpen(true)}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all"
            >
              Open Standard Modal
            </button>
          </div>
        </GlassCard>

        {/* Toggles & Switches */}
        <GlassCard className="p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Toggles & Switches</h3>
            <p className="text-sm text-gray-500 mb-6">Binary choice selection for settings and preferences.</p>
            
            <div className="flex flex-col gap-4">
              <Toggle 
                checked={toggles.t1} 
                onChange={(c) => setToggles({...toggles, t1: c})}
                label="Email Notifications"
                description="Receive daily summary emails"
              />
              <div className="h-px bg-gray-100" />
              <Toggle 
                checked={toggles.t2} 
                onChange={(c) => setToggles({...toggles, t2: c})}
                label="Marketing Communications"
                description="Receive offers and news"
              />
              <div className="h-px bg-gray-100" />
              <Toggle 
                checked={toggles.t3} 
                onChange={(c) => setToggles({...toggles, t3: c})}
                label="Two-factor Authentication"
                description="Require a code when logging in"
              />
            </div>
          </div>
        </GlassCard>

        {/* Tabs */}
        <GlassCard className="p-6 flex flex-col gap-6 md:col-span-2">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Navigation Tabs</h3>
            <p className="text-sm text-gray-500 mb-6">Switch between different views within the same context.</p>
            
            <Tabs 
              tabs={[
                {
                  id: 'tab1',
                  label: <div className="flex items-center gap-2"><User className="w-4 h-4"/> Profile</div>,
                  content: <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600 mt-2">Manage your public profile and avatar.</div>
                },
                {
                  id: 'tab2',
                  label: <div className="flex items-center gap-2"><Bell className="w-4 h-4"/> Notifications</div>,
                  content: <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600 mt-2">Configure how you receive alerts and emails.</div>
                },
                {
                  id: 'tab3',
                  label: <div className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> Billing</div>,
                  content: <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600 mt-2">Update your payment methods and subscription.</div>
                }
              ]}
            />
          </div>
        </GlassCard>

        {/* Form Inputs */}
        <GlassCard className="p-6 flex flex-col gap-6 md:col-span-2">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Inputs & Forms</h3>
            <p className="text-sm text-gray-500 mb-6">Standard text inputs, selects, and file uploads.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-2 border border-black/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all bg-white" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address (Error)</label>
                  <input type="email" defaultValue="not-an-email" className="w-full px-4 py-2 text-rose-900 border border-rose-300 bg-rose-50 rounded-lg focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-all" />
                  <p className="text-xs text-rose-500 mt-1.5">Please enter a valid email address.</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Status Select</label>
                  <select className="w-full px-4 py-2 border border-black/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all bg-white text-gray-700">
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Archived</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Document Upload</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100/50 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:shadow-md group-hover:border-primary/20 transition-all">
                    <UploadCloud className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Click to upload or drag & drop</p>
                  <p className="text-xs text-gray-500">SVG, PNG, JPG or PDF (max. 10MB)</p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

      </div>

      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title="Create New Project"
        description="Fill in the details below to initialize a new workspace."
        footer={
          <>
            <button 
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all"
            >
              Create Project
            </button>
          </>
        }
      >
        <div className="flex flex-col gap-4 py-2">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Project Name</label>
            <input type="text" placeholder="e.g. Q4 Marketing Campaign" className="w-full px-4 py-2 border border-black/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all bg-white" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Description</label>
            <textarea rows={3} placeholder="Briefly describe the purpose of this project..." className="w-full px-4 py-2 border border-black/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all bg-white resize-none" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
