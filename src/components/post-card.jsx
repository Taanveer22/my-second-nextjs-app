import Link from "next/link";

const PostCard = ({ post }) => {
  //   console.log(post);
  const { id, title } = post;

  return (
    <div className="card bg-base-100 card-sm shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{id}</h2>
        <p>{title}</p>
        <div className="justify-center card-actions">
          <Link href={`/posts/${id}`}>
            <button className="btn btn-primary">View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
