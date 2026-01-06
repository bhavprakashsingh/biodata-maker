import React from 'react';
import { BiodataState } from '../types';

interface TemplateProps {
  data: BiodataState;
  colors: any;
}

export const TemplateModern: React.FC<TemplateProps> = ({ data, colors }) => {
  const { personal, family, contact, photoUrl } = data;
  const displayPhoto = photoUrl || "https://picsum.photos/300/400";

  const DataRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null;
    return (
      <div className="flex py-2 border-b border-gray-100 last:border-0">
        <span className={`w-2/5 font-semibold ${colors.accent} text-xs uppercase tracking-wider`}>
          {label}
        </span>
        <span className="w-3/5 text-gray-800 text-sm">
          {value}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-white relative">
      {/* Header with Photo */}
      <div className={`${colors.headerBg} p-8 flex items-center gap-8`}>
        <div className="w-32 h-40 shrink-0 overflow-hidden rounded-lg shadow-lg border-4 border-white">
          <img src={displayPhoto} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h1 className={`text-4xl font-bold ${colors.headerText} mb-2`}>{personal.name || "Your Name"}</h1>
          <div className="flex gap-4 text-sm text-gray-600">
            {personal.dob && <span>📅 {personal.dob}</span>}
            {personal.height && <span>📏 {personal.height}</span>}
          </div>
        </div>
      </div>

      <div className="p-8 grid grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <div>
            <h2 className={`text-xl font-bold ${colors.headerText} mb-4 pb-2 border-b-2 ${colors.border}`}>
              Personal Details
            </h2>
            <div className="space-y-1">
              <DataRow label="Date of Birth" value={personal.dob} />
              <DataRow label="Time of Birth" value={personal.tob} />
              <DataRow label="Place of Birth" value={personal.pob} />
              <DataRow label="Height" value={personal.height} />
              <DataRow label="Complexion" value={personal.complexion} />
              <DataRow label="Rashi" value={personal.rashi} />
              <DataRow label="Caste" value={`${personal.caste} ${personal.subCaste ? `(${personal.subCaste})` : ''}`} />
              <DataRow label="Gotra" value={personal.gotra} />
              <DataRow label="Manglik" value={personal.manglik} />
            </div>
          </div>

          <div>
            <h2 className={`text-xl font-bold ${colors.headerText} mb-4 pb-2 border-b-2 ${colors.border}`}>
              Education & Career
            </h2>
            <div className="space-y-1">
              <DataRow label="Education" value={personal.education} />
              <DataRow label="Occupation" value={personal.occupation} />
              {personal.income && <DataRow label="Income" value={personal.income} />}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div>
            <h2 className={`text-xl font-bold ${colors.headerText} mb-4 pb-2 border-b-2 ${colors.border}`}>
              Family Details
            </h2>
            <div className="space-y-1">
              <DataRow label="Father's Name" value={family.fatherName} />
              <DataRow label="Father's Occ." value={family.fatherOccupation} />
              <DataRow label="Mother's Name" value={family.motherName} />
              <DataRow label="Mother's Occ." value={family.motherOccupation} />
              <DataRow label="Siblings" value={family.siblings} />
              <DataRow label="Native Place" value={family.nativePlace} />
            </div>
          </div>

          <div>
            <h2 className={`text-xl font-bold ${colors.headerText} mb-4 pb-2 border-b-2 ${colors.border}`}>
              Contact Information
            </h2>
            <div className="space-y-1">
              <DataRow label="Phone" value={`${contact.primaryPhone} ${contact.secondaryPhone ? `, ${contact.secondaryPhone}` : ''}`} />
              <DataRow label="Email" value={contact.email} />
              <DataRow label="Address" value={family.address} />
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-gray-400">
        Developed by Bhav Prakash Singh
      </div>
    </div>
  );
};

// Made with Bob
