const PostCard = ({ post }) => {
  //   console.log(post);
  const { id, title, body } = post;

  return (
    <div className="card bg-base-100 card-sm shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{body}</p>
        <div className="justify-center card-actions">
          <button className="btn btn-primary">{id}</button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
