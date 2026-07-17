import SkeletonCard from "@/components/SkeletonCard";

export default function LoadingProducts() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <div className="text-center mb-14">

        <div className="h-10 w-72 bg-gray-300 rounded mx-auto animate-pulse"></div>

        <div className="h-5 w-56 bg-gray-200 rounded mx-auto mt-4 animate-pulse"></div>

      </div>

      <div className="grid md:grid-cols-3 gap-10">

        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />

      </div>

    </div>
  );
}