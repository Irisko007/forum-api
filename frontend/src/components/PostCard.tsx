import type { Post } from '../types/post';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const author = post.author.name || post.author.email;

  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <p>{author} · {post.category.name}</p>
    </article>
  );
}
