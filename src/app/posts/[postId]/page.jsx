const PostIdPage = async ({ params }) => {
  const { postId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
  );
  const post = await res.json();
  console.log(post);
  const { id, title, body } = post;
  return (
    <div className="hero bg-base-300 min-h-screen">
      <div className="hero-content text-center">
        <div className="max-w-md space-y-6">
          <h1 className="text-5xl font-bold">Post id : {id}</h1>
          <h2 className="text-2xl font-medium">Title : {title}</h2>
          <p className="text-justify">Body : {body}</p>
        </div>
      </div>
    </div>
  );
};

export default PostIdPage;
