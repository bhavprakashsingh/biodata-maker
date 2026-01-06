import React from 'react';
import { BiodataState } from '../types';

interface TemplateProps {
  data: BiodataState;
  colors: any;
}

export const TemplateElegant: React.FC<TemplateProps> = ({ data, colors }) => {
  const { personal, family, contact, photoUrl } = data;
  const displayPhoto = photoUrl || "https://picsum.photos/300/400";

  const DataRow = ({ label, value }: { label: string; value?: string }) => {
    if (!value) return null;
    return (
      <div className="flex py-2.5 items-baseline">
        <span className={`w-2/5 font-serif italic ${colors.accent} text-sm`}>
          {label}:
        </span>
        <span className="w-3/5 text-gray-800 font-medium text-base">
          {value}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-white to-gray-50 relative">
      {/* Decorative corners */}
      <div className={`absolute top-0 left-0 w-24 h-24 ${colors.headerBg} opacity-20`} 
           style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
      <div className={`absolute bottom-0 right-0 w-24 h-24 ${colors.headerBg} opacity-20`} 
           style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />

      <div className="relative z-10 p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`inline-block px-8 py-3 ${colors.headerBg} rounded-full mb-4`}>
            <h1 className={`font-serif text-3xl ${colors.headerText} tracking-wide`}>Biodata</h1>
          </div>
          <p className="text-sm text-gray-500 font-serif italic">|| Shri Ganeshay Namah ||</p>
        </div>

        {/* Main Content */}
        <div className="flex gap-8 mb-8">
          {/* Photo */}
          <div className="w-1/3">
            <div className={`p-2 ${colors.headerBg} rounded-lg shadow-xl`}>
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img src={displayPhoto} alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-center mt-4">
              <h2 className={`text-2xl font-serif ${colors.headerText} font-bold`}>
                {personal.name || "Your Name"}
              </h2>
            </div>
          </div>

          {/* Details */}
          <div className="w-2/3 space-y-6">
            <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${colors.border}`}>
              <h3 className={`text-lg font-serif font-bold ${colors.headerText} mb-4`}>Personal Information</h3>
              <DataRow label="Date of Birth" value={personal.dob} />
              <DataRow label="Time of Birth" value={personal.tob} />
              <DataRow label="Place of Birth" value={personal.pob} />
              <DataRow label="Height" value={personal.height} />
              <DataRow label="Complexion" value={personal.complexion} />
              <DataRow label="Rashi" value={personal.rashi} />
              <DataRow label="Religion/Caste" value={`${personal.caste} ${personal.subCaste ? `(${personal.subCaste})` : ''}`} />
              <DataRow label="Gotra" value={personal.gotra} />
              <DataRow label="Manglik" value={personal.manglik} />
            </div>

            <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${colors.border}`}>
              <h3 className={`text-lg font-serif font-bold ${colors.headerText} mb-4`}>Education & Profession</h3>
              <DataRow label="Education" value={personal.education} />
              <DataRow label="Occupation" value={personal.occupation} />
              {personal.income && <DataRow label="Income" value={personal.income} />}
            </div>
          </div>
        </div>

        {/* Family & Contact */}
        <div className="grid grid-cols-2 gap-6">
          <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${colors.border}`}>
            <h3 className={`text-lg font-serif font-bold ${colors.headerText} mb-4`}>Family Background</h3>
            <DataRow label="Father's Name" value={family.fatherName} />
            <DataRow label="Father's Occupation" value={family.fatherOccupation} />
            <DataRow label="Mother's Name" value={family.motherName} />
            <DataRow label="Mother's Occupation" value={family.motherOccupation} />
            <DataRow label="Siblings" value={family.siblings} />
            <DataRow label="Native Place" value={family.nativePlace} />
          </div>

          <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${colors.border}`}>
            <h3 className={`text-lg font-serif font-bold ${colors.headerText} mb-4`}>Contact Details</h3>
            <DataRow label="Mobile" value={`${contact.primaryPhone} ${contact.secondaryPhone ? `, ${contact.secondaryPhone}` : ''}`} />
            <DataRow label="Email" value={contact.email} />
            <DataRow label="Address" value={family.address} />
          </div>
        </div>

        <div className="text-center mt-8 text-xs text-gray-400 font-serif">
          Developed by Bhav Prakash Singh
        </div>
      </div>
    </div>
  );
};

// Made with Bob
