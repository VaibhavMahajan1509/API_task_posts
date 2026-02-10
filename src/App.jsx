import { PostProvider, usePosts } from "./context/PostContext";
import PostList from "./components/PostList";
import Pagination from "./components/Pagination";

const Content = () => {
  const { loading } = usePosts();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <PostList />
      <Pagination />
    </>
  );
};

const App = () => {
  return (
    <PostProvider>
      <div className="min-h-screen bg-slate-100 py-8 px-4">
        <h1 className="text-4xl font-bold text-center mb-10">Posts Feed</h1>
        <Content />
      </div>
    </PostProvider>
  );
};

export default App;

