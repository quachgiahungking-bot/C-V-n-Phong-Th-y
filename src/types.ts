export interface UserData {
  uid: string;
  email: string | null;
  fullName: string;
  dob: string;
  gender: string;
  goal: string;
}

export interface Gemstone {
  name: string;
  image_prompt: string;
  history: string;
  properties: string;
  sources: string;
  care: string;
}

export interface ConsultationResult {
  consultation: string;
  gemstones: Gemstone[];
  socialPost?: string;
}
