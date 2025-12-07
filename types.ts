export interface SocialLinks {
  linkedin: string;
  twitter: string;
  youtube: string;
  instagram: string;
}

export interface SignatureData {
  name: string;
  title: string;
  company: string;
  website: string;
  email: string;
  address: string;
  phone: string;
  logoUrl: string;
  bannerUrl: string;
  socials: SocialLinks;
  disclaimer: string;
}

export const initialSignatureData: SignatureData = {
  name: "Asim Siddiqui",
  title: "VP of Marketing & Sales",
  company: "Qualent Media",
  website: "qualentmedia.com",
  email: "asim@qualentmedia.com",
  address: "Austin, TX 78750, United States",
  phone: "",
  logoUrl: "https://ui-avatars.com/api/?name=Q+M&background=0D8ABC&color=fff&size=128&rounded=true&bold=true",
  bannerUrl: "https://picsum.photos/600/150",
  socials: {
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com"
  },
  disclaimer: "IMPORTANT: The contents of this email and any attachments are confidential. They are intended for the named recipient(s) only. If you have received this email by mistake, please notify the sender immediately."
};