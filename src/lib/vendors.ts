export type Vendor={name:string;category:'music'|'floral'|'makeup'|'styling';image:string;location:string;about:string};
export const CATEGORIES=[{id:'all',key:'all'},{id:'music',key:'music'},{id:'floral',key:'floral'},{id:'makeup',key:'makeup'},{id:'styling',key:'styling'}] as const;
// Vendor profiles are intentionally empty until the business approves real vendor details.
export const VENDORS:Vendor[]=[];
