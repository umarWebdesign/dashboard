import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Mail, Phone, MapPin, Building, Globe, Calendar, FileText, ChevronLeft, Edit2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ContactProfile() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl pb-10">
      <div className="flex justify-between items-start">
        <Link to="/modules/crm/contacts" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Contacts
        </Link>
        <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors flex items-center gap-2">
           <Edit2 className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex flex-col gap-6">
          <GlassCard className="p-6 text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 mb-4">
              <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="Contact" className="w-full h-full object-cover" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Sarah Jenkins</h2>
            <p className="text-sm text-primary font-medium mb-1">VP of Product</p>
            <p className="text-sm text-gray-500 mb-6">Acme Corp</p>
            
            <div className="w-full flex justify-center gap-3 border-t border-gray-100 pt-6">
              <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Info</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>sarah@acmecorp.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Building className="w-4 h-4 text-gray-400" />
                <span>Acme Corp</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Globe className="w-4 h-4 text-gray-400" />
                <span>acmecorp.com</span>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="md:col-span-2 flex flex-col gap-6">
          <GlassCard className="p-6 border-b-4 border-b-primary overflow-hidden">
            <h3 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">About</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Sarah is the VP of Product at Acme Corp, overseeing the development of their enterprise SaaS platform. She's key decision-maker for new tool integrations.
            </p>
            
            <h3 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Recent Activity</h3>
            <div className="flex flex-col gap-5">
              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Email sent: "Q4 Proposal Update"</p>
                  <p className="text-xs text-gray-500 mt-0.5">Today at 10:42 AM</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Discovery Call completed</p>
                  <p className="text-xs text-gray-500 mt-0.5">Yesterday</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Meeting scheduled: "Contract Review"</p>
                  <p className="text-xs text-gray-500 mt-0.5">Oct 12, 2023</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
