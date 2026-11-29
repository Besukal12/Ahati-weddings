export type Vendor = {
  name: string;
  category: "music" | "floral" | "makeup" | "styling";
  image: string;
  location: string;
  about: string;
};

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "music", label: "Music & DJ" },
  { id: "floral", label: "Floral & Decor" },
  { id: "makeup", label: "Makeup & Beauty" },
  { id: "styling", label: "Bridal Styling" },
] as const;

// Vendor profiles are intentionally not populated with demo names. Add only client-approved, verified vendors.
export const VENDORS: Vendor[] = [];
