import Image from "next/image";

const FoodIdPage = async ({ params }) => {
  const { foodId } = await params;
  // console.log(foodId);

  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`,
  );
  const data = await res.json();
  const food = data.data;
  // console.log(food);

  const {
    image_link,
    origin_and_popularity,
    dish_name,
    main_ingredients,
    possible_price_in_dhaka,
  } = food;

  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row gap-12 ">
          <Image
            src={image_link}
            alt="food"
            width={400}
            height={400}
            loading="eager"
          ></Image>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">{dish_name}</h1>
            <p className="text-md">{origin_and_popularity}</p>
            <ul className="list-disc">
              {main_ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <div className="border-2 border-green-400 p-4">
              {Object.entries(possible_price_in_dhaka || {}).map(
                ([property, value]) => (
                  <div key={property} className="flex gap-3">
                    <p>{property}</p>
                    <p>{value}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodIdPage;
