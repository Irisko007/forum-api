/** Mirrors the Post entity in the forum-api backend. */
export interface Post {
  id: number;
  title: string;
  content: string;
  author: { email: string; name: string | null };
  category: { name: string };
}
