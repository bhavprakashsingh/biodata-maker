import React from 'react';
import { BiodataState } from '../types';
import { TemplateModern } from './TemplateModern';
import { TemplateElegant } from './TemplateElegant';
import { TemplateMinimal } from './TemplateMinimal';

interface PreviewProps {
  data: BiodataState;
}

export const PreviewTemplate: React.FC<PreviewProps> = ({ data }) => {
  const { personal, family, contact, photoUrl, colorTheme, templateId } = data;

  // Color mapping
  const colors = {
    gold: {
      border: 'border-amber-400',
      headerBg: 'bg-amber-100',
      headerText: 'text-amber-900',
      accent: 'text-amber-700'
    },
    rose: {
      border: 'border-rose-300',
      headerBg: 'bg-rose-100',
      headerText: 'text-rose-900',
      accent: 'text-rose-700'
    },
    blue: {
      border: 'border-slate-400',
      headerBg: 'bg-slate-100',
      headerText: 'text-slate-900',
      accent: 'text-slate-700'
    },
    green: {
      border: 'border-emerald-400',
      headerBg: 'bg-emerald-100',
      headerText: 'text-emerald-900',
      accent: 'text-emerald-700'
    },
    purple: {
      border: 'border-purple-400',
      headerBg: 'bg-purple-100',
      headerText: 'text-purple-900',
      accent: 'text-purple-700'
    },
    teal: {
      border: 'border-teal-400',
      headerBg: 'bg-teal-100',
      headerText: 'text-teal-900',
      accent: 'text-teal-700'
    },
    burgundy: {
      border: 'border-red-600',
      headerBg: 'bg-red-100',
      headerText: 'text-red-900',
      accent: 'text-red-700'
    },
    navy: {
      border: 'border-blue-800',
      headerBg: 'bg-blue-100',
      headerText: 'text-blue-900',
      accent: 'text-blue-700'
    }
  }[colorTheme];

  const DataRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null;
    return (
      <div className="flex py-1.5 items-baseline">
        <span className={`w-1/3 font-bold ${colors.accent} text-sm uppercase tracking-wide shrink-0`}>
          {label}
        </span>
        <span className="w-2/3 text-gray-800 font-medium text-base ml-2">
          {value}
        </span>
      </div>
    );
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <div className={`mt-6 mb-4 px-4 py-1.5 ${colors.headerBg} rounded-r-full border-l-4 ${colors.border} w-full`}>
      <h3 className={`font-display font-bold text-lg uppercase tracking-wider ${colors.headerText}`}>
        {title}
      </h3>
    </div>
  );

  const displayPhoto = photoUrl || "https://picsum.photos/300/400";

  // Render different templates based on templateId
  if (templateId === 'modern') {
    return <TemplateModern data={data} colors={colors} />;
  }
  
  if (templateId === 'elegant') {
    return <TemplateElegant data={data} colors={colors} />;
  }
  
  if (templateId === 'minimal') {
    return <TemplateMinimal data={data} colors={colors} />;
  }

  // Default: Classic template
  return (
    <div id="biodata-preview" className="w-full h-full bg-white relative overflow-hidden print:overflow-visible">
      {/* Decorative Frame */}
      <div className={`absolute inset-0 m-2 border-2 ${colors.border} pointer-events-none z-10 print:m-0`} />
      <div className={`absolute inset-0 m-3 border ${colors.border} border-dashed pointer-events-none z-10 print:m-1`} />
      
      {/* Corner Florals (CSS approximation using SVG) */}
      <div className="absolute top-0 left-0 w-32 h-32 text-amber-300 pointer-events-none z-0 opacity-40">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M0,0 Q50,0 50,50 Q0,50 0,0 M10,10 Q40,10 40,40 Q10,40 10,10" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 text-amber-300 pointer-events-none z-0 opacity-40 rotate-180">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M0,0 Q50,0 50,50 Q0,50 0,0 M10,10 Q40,10 40,40 Q10,40 10,10" />
        </svg>
      </div>

      <div className="relative z-20 p-10 h-full flex flex-col font-serif">
        
        {/* Header Title */}
        <div className="text-center mb-8">
             <div className="inline-block relative">
                 <h1 className="font-script text-5xl text-gray-800 mb-2">Biodata</h1>
                 <div className={`h-1 w-24 mx-auto ${colors.headerBg} rounded-full`}></div>
             </div>
             <p className="font-display text-sm text-gray-500 mt-2 tracking-[0.3em] uppercase">
                || Shri Ganeshay Namah ||
             </p>
        </div>

        {/* Top Section: Photo & Personal Basic */}
        <div className="flex flex-row-reverse justify-between items-start gap-8 mb-6">
            
            {/* Photo Frame */}
            <div className="w-1/3 shrink-0">
                <div className={`p-1 border-2 ${colors.border} shadow-lg rotate-1`}>
                    <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 relative">
                        <img 
                            src={displayPhoto} 
                            alt="Profile" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                </div>
            </div>

            {/* Basic Info (Aligned top left next to photo) */}
            <div className="w-2/3 pt-2">
                <SectionHeader title="Personal Details" />
                <DataRow label="Name" value={personal.name} />
                <DataRow label="Date of Birth" value={personal.dob} />
                <DataRow label="Time of Birth" value={personal.tob} />
                <DataRow label="Place of Birth" value={personal.pob} />
                <DataRow label="Height" value={personal.height} />
                <DataRow label="Complexion" value={personal.complexion} />
                <DataRow label="Rashi" value={personal.rashi} />
                <DataRow label="Religion/Caste" value={`${personal.caste} ${personal.subCaste ? `(${personal.subCaste})` : ''}`} />
                <DataRow label="Gotra" value={personal.gotra} />
                <DataRow label="Manglik" value={personal.manglik} />
                <DataRow label="Education" value={personal.education} />
                <DataRow label="Occupation" value={personal.occupation} />
                {personal.income && <DataRow label="Income" value={personal.income} />}
            </div>
        </div>

        {/* Family Details */}
        <div className="mb-4">
             <SectionHeader title="Family Details" />
             <div className="grid grid-cols-1 gap-x-8">
                 <DataRow label="Father's Name" value={family.fatherName} />
                 <DataRow label="Father's Occ." value={family.fatherOccupation} />
                 <DataRow label="Mother's Name" value={family.motherName} />
                 <DataRow label="Mother's Occ." value={family.motherOccupation} />
                 <DataRow label="Siblings" value={family.siblings} />
                 <DataRow label="Native Place" value={family.nativePlace} />
             </div>
        </div>

        {/* Contact Details */}
        <div className="mb-auto">
             <SectionHeader title="Contact Details" />
             <DataRow label="Contact No." value={`${contact.primaryPhone} ${contact.secondaryPhone ? `, ${contact.secondaryPhone}` : ''}`} />
             <DataRow label="Email ID" value={contact.email} />
             <DataRow label="Address" value={family.address} />
        </div>

        <div className="text-center mt-12 pb-4">
            <span className="text-xs text-gray-400 font-sans tracking-widest uppercase">Developed by Bhav Prakash Singh</span>
        </div>

      </div>
    </div>
  );
};