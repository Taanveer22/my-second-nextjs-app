import { use } from "react";
import PostCard from "./post-card";

const AllPosts = ({ postsPromise }) => {
  const posts = use(postsPromise);
  // console.log(posts);

  return (
    <div>
      <h1 className="text-xl text-center my-6">
        All Posts component available items: {posts.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post}></PostCard>
        ))}
      </div>
    </div>
  );
};

export default AllPosts;
