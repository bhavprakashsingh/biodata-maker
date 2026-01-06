import React, { useState, useRef, useCallback } from 'react';
import { INITIAL_BIODATA, BiodataState } from './types';
import { TextInput, TextArea, SelectInput } from './components/InputFields';
import { PreviewTemplate } from './components/PreviewTemplate';
import { generateBioSummary } from './services/geminiService';
import { 
  Printer, 
  Download, 
  Wand2, 
  User, 
  Users, 
  Phone, 
  Palette, 
  Image as ImageIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<BiodataState>(INITIAL_BIODATA);
  const [activeTab, setActiveTab] = useState<'personal' | 'family' | 'contact' | 'appearance'>('personal');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handlePrint = () => {
    window.print();
  };

  const handleInputChange = (section: keyof BiodataState, field: string, value: string) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section] as any,
        [field]: value
      }
    }));
  };

  const handleThemeChange = (theme: BiodataState['colorTheme']) => {
    setData(prev => ({ ...prev, colorTheme: theme }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const summary = await generateBioSummary(data);
    setData(prev => ({ ...prev, aiSummary: summary }));
    setIsGenerating(false);
  };

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
        activeTab === id 
          ? 'border-amber-500 text-amber-700 bg-amber-50' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100 font-sans">
      
      {/* Editor Sidebar (No Print) */}
      <div className="w-full md:w-[450px] bg-white shadow-xl z-20 flex flex-col h-screen overflow-hidden no-print border-r border-gray-200">
        
        {/* Sidebar Header */}
        <div className="p-5 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-amber-500 text-white p-1.5 rounded-lg">
                <Wand2 size={20} />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">BioCraft</h1>
          </div>
          <p className="text-xs text-gray-500">Professional Biodata Maker</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide">
          <TabButton id="personal" label="Personal" icon={User} />
          <TabButton id="family" label="Family" icon={Users} />
          <TabButton id="contact" label="Contact" icon={Phone} />
          <TabButton id="appearance" label="Style" icon={Palette} />
        </div>

        {/* Scrollable Form Area */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          
          {/* PERSONAL TAB */}
          {activeTab === 'personal' && (
            <div className="space-y-4 animate-fadeIn">
               <TextInput label="Full Name" value={data.personal.name} onChange={(e) => handleInputChange('personal', 'name', e.target.value)} placeholder="Enter your full name" />
               <div className="grid grid-cols-2 gap-4">
                 <SelectInput label="Gender" value={data.personal.gender} options={['Male', 'Female']} onChange={(e) => handleInputChange('personal', 'gender', e.target.value)} />
                 <TextInput label="Date of Birth" type="date" value={data.personal.dob} onChange={(e) => handleInputChange('personal', 'dob', e.target.value)} />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <TextInput label="Time of Birth" type="time" value={data.personal.tob} onChange={(e) => handleInputChange('personal', 'tob', e.target.value)} />
                 <TextInput label="Place of Birth" value={data.personal.pob} onChange={(e) => handleInputChange('personal', 'pob', e.target.value)} placeholder="City, State" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <TextInput label="Height" value={data.personal.height} onChange={(e) => handleInputChange('personal', 'height', e.target.value)} placeholder="e.g., 5' 8 inches" />
                 <TextInput label="Complexion" value={data.personal.complexion || ''} onChange={(e) => handleInputChange('personal', 'complexion', e.target.value)} placeholder="e.g., Fair, Wheatish" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <TextInput label="Caste" value={data.personal.caste} onChange={(e) => handleInputChange('personal', 'caste', e.target.value)} placeholder="Enter caste" />
                 <TextInput label="Sub Caste" value={data.personal.subCaste || ''} onChange={(e) => handleInputChange('personal', 'subCaste', e.target.value)} placeholder="Optional" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <TextInput label="Gotra" value={data.personal.gotra || ''} onChange={(e) => handleInputChange('personal', 'gotra', e.target.value)} placeholder="Optional" />
                  <SelectInput label="Manglik" value={data.personal.manglik || 'No'} options={['No', 'Yes', 'Anshik']} onChange={(e) => handleInputChange('personal', 'manglik', e.target.value)} />
               </div>
               <TextInput label="Rashi" value={data.personal.rashi || ''} onChange={(e) => handleInputChange('personal', 'rashi', e.target.value)} placeholder="e.g., Aries, Taurus" />
               <TextArea label="Education Details" value={data.personal.education} onChange={(e) => handleInputChange('personal', 'education', e.target.value)} rows={2} placeholder="e.g., B.Tech in Computer Science from XYZ University" />
               <TextArea label="Occupation / Job" value={data.personal.occupation} onChange={(e) => handleInputChange('personal', 'occupation', e.target.value)} rows={2} placeholder="e.g., Software Engineer at ABC Company" />
               <TextInput label="Income (Optional)" value={data.personal.income || ''} onChange={(e) => handleInputChange('personal', 'income', e.target.value)} placeholder="e.g., 10 LPA" />
            </div>
          )}

          {/* FAMILY TAB */}
          {activeTab === 'family' && (
            <div className="space-y-4 animate-fadeIn">
               <TextInput label="Father's Name" value={data.family.fatherName} onChange={(e) => handleInputChange('family', 'fatherName', e.target.value)} placeholder="Enter father's name" />
               <TextInput label="Father's Occupation" value={data.family.fatherOccupation} onChange={(e) => handleInputChange('family', 'fatherOccupation', e.target.value)} placeholder="e.g., Business, Service" />
               <hr className="border-gray-100" />
               <TextInput label="Mother's Name" value={data.family.motherName} onChange={(e) => handleInputChange('family', 'motherName', e.target.value)} placeholder="Enter mother's name" />
               <TextInput label="Mother's Occupation" value={data.family.motherOccupation} onChange={(e) => handleInputChange('family', 'motherOccupation', e.target.value)} placeholder="e.g., Homemaker, Teacher" />
               <hr className="border-gray-100" />
               <TextArea label="Siblings Details" value={data.family.siblings} onChange={(e) => handleInputChange('family', 'siblings', e.target.value)} rows={3} placeholder="e.g. 1 Elder Brother (Engineer), 1 Younger Sister (Student)" />
               <TextArea label="Native Place / Origins" value={data.family.nativePlace || ''} onChange={(e) => handleInputChange('family', 'nativePlace', e.target.value)} rows={2} />
            </div>
          )}

          {/* CONTACT TAB */}
          {activeTab === 'contact' && (
            <div className="space-y-4 animate-fadeIn">
               <TextInput label="Primary Mobile No." value={data.contact.primaryPhone} onChange={(e) => handleInputChange('contact', 'primaryPhone', e.target.value)} placeholder="+91 98765 43210" />
               <TextInput label="Secondary Mobile No." value={data.contact.secondaryPhone || ''} onChange={(e) => handleInputChange('contact', 'secondaryPhone', e.target.value)} placeholder="Optional" />
               <TextInput label="Email Address" type="email" value={data.contact.email} onChange={(e) => handleInputChange('contact', 'email', e.target.value)} placeholder="your.email@example.com" />
               <TextArea label="Residential Address" value={data.family.address} onChange={(e) => handleInputChange('family', 'address', e.target.value)} rows={3} placeholder="Enter complete address with city and state" />
            </div>
          )}

          {/* APPEARANCE TAB */}
          {activeTab === 'appearance' && (
            <div className="space-y-6 animate-fadeIn">
              
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                  Template Style
                </label>
                <div className="grid grid-cols-2 gap-3 mb-6">
                   {[
                     { id: 'classic', name: 'Classic', desc: 'Traditional layout' },
                     { id: 'modern', name: 'Modern', desc: 'Clean & minimal' },
                     { id: 'elegant', name: 'Elegant', desc: 'Sophisticated design' },
                     { id: 'minimal', name: 'Minimal', desc: 'Simple & focused' },
                   ].map((template) => (
                     <button
                       key={template.id}
                       onClick={() => setData(prev => ({ ...prev, templateId: template.id as any }))}
                       className={`p-3 rounded-lg border-2 transition-all text-left ${
                         data.templateId === template.id ? 'border-amber-500 bg-amber-50' : 'border-gray-100 hover:border-gray-200'
                       }`}
                     >
                       <div className="text-sm font-bold text-gray-700">{template.name}</div>
                       <div className="text-xs text-gray-500">{template.desc}</div>
                     </button>
                   ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                  Upload Photo
                </label>
                <div className="flex items-center gap-4">
                   <div className="w-20 h-24 bg-gray-100 border border-gray-300 rounded overflow-hidden flex items-center justify-center">
                     {data.photoUrl ? <img src={data.photoUrl} className="w-full h-full object-cover" /> : <User className="text-gray-400" />}
                   </div>
                   <div className="flex-1">
                     <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 px-4 rounded shadow-sm inline-flex items-center gap-2">
                       <ImageIcon size={16} />
                       Choose Image
                       <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                     </label>
                     <p className="text-[10px] text-gray-400 mt-2">Recommended: Portrait orientation (3:4 ratio)</p>
                   </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                  Color Theme
                </label>
                <div className="grid grid-cols-2 gap-3">
                   {[
                     { id: 'gold', name: 'Royal Gold', color: 'bg-amber-400' },
                     { id: 'rose', name: 'Soft Rose', color: 'bg-rose-400' },
                     { id: 'blue', name: 'Classic Blue', color: 'bg-slate-500' },
                     { id: 'green', name: 'Fresh Emerald', color: 'bg-emerald-500' },
                     { id: 'purple', name: 'Royal Purple', color: 'bg-purple-500' },
                     { id: 'teal', name: 'Ocean Teal', color: 'bg-teal-500' },
                     { id: 'burgundy', name: 'Deep Burgundy', color: 'bg-red-700' },
                     { id: 'navy', name: 'Navy Blue', color: 'bg-blue-900' },
                   ].map((theme) => (
                     <button
                       key={theme.id}
                       onClick={() => handleThemeChange(theme.id as any)}
                       className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                         data.colorTheme === theme.id ? 'border-amber-500 bg-amber-50' : 'border-gray-100 hover:border-gray-200'
                       }`}
                     >
                       <div className={`w-6 h-6 rounded-full ${theme.color} shadow-sm`} />
                       <span className="text-sm font-medium text-gray-700">{theme.name}</span>
                     </button>
                   ))}
                </div>
              </div>

            </div>
          )}

        </div>
        
        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
           <button 
             onClick={handlePrint}
             className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
           >
             <Printer size={18} />
             Print / Save as PDF
           </button>
           <p className="text-[10px] text-center text-gray-400 mt-2">
             Tip: In print settings, enable "Background graphics"
           </p>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-gray-200 p-8 overflow-y-auto flex items-start justify-center md:h-screen print:p-0 print:h-auto print:overflow-visible">
         <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] print:shadow-none print:w-full print:h-full transition-all duration-300 origin-top scale-[0.5] sm:scale-[0.6] md:scale-[0.7] lg:scale-[0.8] xl:scale-[0.9] 2xl:scale-100 print:scale-100">
            <PreviewTemplate data={data} />
         </div>
      </div>

    </div>
  );
};

export default App;