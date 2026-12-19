import FoodCard from "@/components/food-card";

const FoodsPage = async () => {
  "use cache";
  const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods`);
  const data = await res.json();

  const foods = data.data;
  // console.log(foods);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6 text-center">
        Foods Page Item Available: {foods.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food}></FoodCard>
        ))}
      </div>
    </div>
  );
};

export default FoodsPage;
