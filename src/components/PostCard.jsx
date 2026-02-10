const PostCard = ({ post, onDelete }) => {
  return (
    <div className="bg-white rounded-lg transition relative overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() => onDelete(post.id)}
        className="absolute top-2 right-2 z-10 w-7 h-7 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-lg hover:bg-red-200"
      >
        ×
      </button>

      <img
        src={`https://picsum.photos/seed/${post.id}/300/150`}
        alt="Post"
        className="w-full h-36 object-cover"
      />

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-md font-semibold mb-1">
            {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3">{post.body}</p>
        </div>
        <p className="text-xs text-gray-500 mt-2">Mon, 21 Dec 2020</p>
      </div>
    </div>
  );
};

export default PostCard;
