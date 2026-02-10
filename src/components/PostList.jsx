import React from "react";
import { usePosts } from "../context/PostContext";
import PostCard from "./postCard";

const PostList = () => {
  const { currentPosts, removePost } = usePosts();

  return (
    <div className="max-w-4xl mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {currentPosts.map((post) => (
        <PostCard key={post.id} post={post} onDelete={removePost} />
      ))}
    </div>
  );
};

export default PostList;