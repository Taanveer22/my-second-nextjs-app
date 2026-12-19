import Image from "next/image";
import Link from "next/link";

const FoodCard = ({ food }) => {
  const { id, dish_name, origin_and_popularity, image_link } = food;
  // console.log(food);

  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure className="px-10 pt-10">
        <Image
          src={image_link}
          alt="food"
          width="200"
          height="200"
          loading="eager"
        ></Image>
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{dish_name}</h2>
        <p>{origin_and_popularity.slice(0, 105)}</p>
        <div className="card-actions">
          <Link href={`/foods/${id}`}>
            <button className="btn btn-primary">See Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
