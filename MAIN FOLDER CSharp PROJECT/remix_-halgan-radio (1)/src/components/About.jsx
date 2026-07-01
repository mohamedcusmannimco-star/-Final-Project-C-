import React from 'react';
import { ArrowLeft, BookOpen, Heart, Radio, Mail, MapPin, Phone, Award } from 'lucide-react';

export default function About({ onBack, programs = [] }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between" id="about-page">
      <div className="max-w-4xl mx-auto px-6 py-12 w-full space-y-12">
        
        {/* Navigation back */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Welcome Page
        </button>

        {/* Title Block */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            About Halgan Radio
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">The Pulse of Somali Broadcasting</h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Halgan Radio has been broadcasting cultural heritage, national news, educational forums, and entertainment programs. Our purpose is to inspire and engage through robust programming, modern telemetry management, and dedicated presenter workflows.
          </p>
        </div>

        {/* Core Values / Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-3">
            <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              To provide authentic, independent, and educational broadcast programming that bridges cultural values, keeps citizens informed with verified news, and promotes progress across our listeners' demographics.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-3">
            <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              To remain the most trusted broadcast authority in the region, adapting modern technologies to amplify community voices, support new talents, and streamline broadcaster management.
            </p>
          </div>
        </div>

        {/* Current Radio Schedule / Programs Offered */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Radio className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl font-bold text-white">Our Signature Programs</h2>
          </div>
          
          {programs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {programs.map((p, idx) => (
                <div key={idx} className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-lg flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-amber-400 text-base">{p.programName}</h4>
                    <p className="text-xs text-slate-400 mt-1">{p.description}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-slate-800/60 text-xs text-slate-500 font-mono">
                    Hours: {p.startTime} - {p.endTime}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 italic">No scheduled programs available at this time.</p>
          )}
        </div>

        {/* Contact info / Frequencies */}
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-xl space-y-6">
          <h3 className="text-xl font-bold text-white">Station Contacts & Coverage</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-400">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <strong className="text-slate-300 block mb-1">HQ Address</strong>
                <span>Broadcasting House, Halgan District, Somalia</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <strong className="text-slate-300 block mb-1">Email Us</strong>
                <a href="mailto:contact@halganradio.so" className="hover:text-amber-400 transition-colors">contact@halganradio.so</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <strong className="text-slate-300 block mb-1">Telephone</strong>
                <span>+252 61 700122</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-slate-500 text-xs mt-12">
        <p>© 2026 Halgan Radio Management System. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
