"use client"; // Error boundaries must be Client Components

export default function Error() {
  return (
    <section className="flex justify-center items-center h-screen">
      <div className="text-2xl font-semibold text-red-500 space-y-4">
        <h2>Something went wrong!</h2>
        <button>Please try again later</button>
      </div>
    </section>
  );
}
