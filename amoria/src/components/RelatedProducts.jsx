"use client";

import { useProducts } from "@/context/ProductContext";
import ProductCard from "./ProductCard";

export default function RelatedProducts({
  currentId,
  category,
}) {
  const { products } = useProducts();

  const relatedProducts = products
    .filter(
      (item) =>
        String(item.id) !== String(currentId) &&
        item.category === category
    )
    .slice(0, 3);

  if (relatedProducts.length === 0) {
    return (
      <div className="text-center text-gray-500">
        No Related Products
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {relatedProducts.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          image={product.image}
          name={product.name}
          description={product.description}
          category={product.category}
          price={product.price}
          badge={product.badge}
          rating={product.rating}
        />
      ))}
    </div>
  );
}