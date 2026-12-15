import en from "@/messages/en.json";

export type PostSection={heading:string;paragraphs:string[];bullets?:string[]};
export type Post={slug:string;title:string;excerpt:string;category:string;date:string;readTime:string;image:string;sections:PostSection[]};

export const POSTS: Post[] = en.journal.posts;
export const POST_CATEGORIES: string[] = en.journal.categories;
