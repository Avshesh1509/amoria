import products from "@/data/products";
import ProductCard from "./ProductCard";

export default function Products() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-purple-700">
            Our Products
          </h2>

          <p className="text-gray-500 mt-3">
            Discover our handmade resin collection
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              description={product.description}
              category={product.category}
              price={product.price}
              rating={product.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}