export interface PersonalDetails {
  name: string;
  gender: string;
  dob: string;
  tob: string;
  pob: string; // Place of Birth
  height: string;
  weight?: string;
  complexion?: string;
  bloodGroup?: string;
  education: string;
  occupation: string;
  income?: string;
  rashi?: string;
  nakshatra?: string;
  caste: string;
  subCaste?: string;
  gotra?: string;
  manglik?: string;
  languages?: string;
}

export interface FamilyDetails {
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  siblings: string; // Free text for brothers/sisters
  address: string;
  nativePlace?: string;
}

export interface ContactDetails {
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
}

export interface BiodataState {
  personal: PersonalDetails;
  family: FamilyDetails;
  contact: ContactDetails;
  photoUrl: string | null;
  templateId: 'classic' | 'modern' | 'elegant' | 'minimal';
  colorTheme: 'gold' | 'rose' | 'blue' | 'green' | 'purple' | 'teal' | 'burgundy' | 'navy';
  aiSummary: string;
}

export const INITIAL_BIODATA: BiodataState = {
  personal: {
    name: "",
    gender: "Male",
    dob: "",
    tob: "",
    pob: "",
    height: "",
    education: "",
    occupation: "",
    caste: "",
    subCaste: "",
    gotra: "",
    manglik: "No",
    complexion: "",
    rashi: ""
  },
  family: {
    fatherName: "",
    fatherOccupation: "",
    motherName: "",
    motherOccupation: "",
    siblings: "",
    address: "",
  },
  contact: {
    primaryPhone: "",
    email: ""
  },
  photoUrl: null,
  templateId: 'classic',
  colorTheme: 'gold',
  aiSummary: ""
};