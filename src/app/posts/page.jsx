import AllPosts from "@/components/all-posts";
import { Suspense } from "react";
import Loading from "../loading";

const PostsPage = () => {
  const postsPromise = fetch(`https://jsonplaceholder.typicode.com/posts`)
    .then((res) => {
      return res.json();
    })
    .catch((error) => {
      console.log("posts error", error);
      return [];
    });

  return (
    <div>
      <h1 className="text-center text-2xl">
        Welcome to the app router posts page
      </h1>
      <Suspense fallback={<Loading></Loading>}>
        <AllPosts postsPromise={postsPromise}></AllPosts>
      </Suspense>
    </div>
  );
};

export default PostsPage;
