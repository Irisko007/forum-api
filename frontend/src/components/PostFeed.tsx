import type { Post } from '../types/post';
import { PostCard } from './PostCard';

interface PostFeedProps {
  posts: Post[];
  isLoading: boolean;
  isError: boolean;
}

export function PostFeed({ posts, isLoading, isError }: PostFeedProps) {
  return (
    <section aria-labelledby="feed-title">
      <h2 id="feed-title">Пости</h2>
      {isLoading ? (
        <p role="status">Завантаження постів…</p>
      ) : isError ? (
        <p role="alert">Не вдалося завантажити пости.</p>
      ) : posts.length === 0 ? (
        <p role="status">Поки що немає постів.</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </section>
  );
}
