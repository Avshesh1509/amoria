import products from "@/data/products";
import ProductCard from "./ProductCard";

export default function RelatedProducts({ currentId, category }) {

  const relatedProducts = products.filter(
    (product) =>
      product.category === category &&
      product.id !== currentId
  );

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-24">

      <h2 className="text-4xl font-bold text-center mb-12">
        You May Also Like
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
        {relatedProducts.map((product) => (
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

    </section>
  );
}