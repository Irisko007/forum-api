import { PostFeed } from './components/PostFeed';
import { RegisterForm } from './components/RegisterForm';
import { LoginForm } from './components/LoginForm';
import { useGetMeQuery, useGetPostsQuery } from './api/baseApi';

function App() {
  const { data: posts = [], isLoading, isError } = useGetPostsQuery();
  const { data: user, isLoading: isUserLoading } = useGetMeQuery();

  return (
    <main>
      <h1>Форум</h1>
      {user ? <p>{user.email}</p> : !isUserLoading && (
        <>
          <RegisterForm />
          <LoginForm />
        </>
      )}
      <PostFeed posts={posts} isLoading={isLoading} isError={isError} />
    </main>
  );
}

export default App;
