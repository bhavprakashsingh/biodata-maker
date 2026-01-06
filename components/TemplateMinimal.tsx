import React from 'react';
import { BiodataState } from '../types';

interface TemplateProps {
  data: BiodataState;
  colors: any;
}

export const TemplateMinimal: React.FC<TemplateProps> = ({ data, colors }) => {
  const { personal, family, contact, photoUrl } = data;
  const displayPhoto = photoUrl || "https://picsum.photos/300/400";

  const DataRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null;
    return (
      <div className="grid grid-cols-3 gap-4 py-2 border-b border-gray-100">
        <span className="text-gray-500 text-sm font-medium">{label}</span>
        <span className="col-span-2 text-gray-900 text-sm">{value}</span>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-white p-12">
      {/* Header */}
      <div className="flex items-start gap-8 mb-10 pb-8 border-b-2 border-gray-200">
        <div className="w-32 h-40 shrink-0 overflow-hidden border border-gray-300">
          <img src={displayPhoto} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-light text-gray-900 mb-2">{personal.name || "Your Name"}</h1>
          <div className="flex gap-6 text-sm text-gray-600 mb-4">
            {personal.dob && <span>{personal.dob}</span>}
            {personal.height && <span>{personal.height}</span>}
            {personal.pob && <span>{personal.pob}</span>}
          </div>
          {personal.education && (
            <p className="text-sm text-gray-700 mb-1">{personal.education}</p>
          )}
          {personal.occupation && (
            <p className="text-sm text-gray-700">{personal.occupation}</p>
          )}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wider">Personal</h2>
            <div className="space-y-0">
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
            <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wider">Education</h2>
            <div className="space-y-0">
              <DataRow label="Qualification" value={personal.education} />
              <DataRow label="Occupation" value={personal.occupation} />
              {personal.income && <DataRow label="Income" value={personal.income} />}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wider">Family</h2>
            <div className="space-y-0">
              <DataRow label="Father" value={family.fatherName} />
              <DataRow label="Father's Work" value={family.fatherOccupation} />
              <DataRow label="Mother" value={family.motherName} />
              <DataRow label="Mother's Work" value={family.motherOccupation} />
              <DataRow label="Siblings" value={family.siblings} />
              <DataRow label="Native Place" value={family.nativePlace} />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wider">Contact</h2>
            <div className="space-y-0">
              <DataRow label="Phone" value={contact.primaryPhone} />
              {contact.secondaryPhone && <DataRow label="Alt. Phone" value={contact.secondaryPhone} />}
              <DataRow label="Email" value={contact.email} />
              <DataRow label="Address" value={family.address} />
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 pt-8 border-t border-gray-200 text-xs text-gray-400">
        Developed by Bhav Prakash Singh
      </div>
    </div>
  );
};

// Made with Bob
