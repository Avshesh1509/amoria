export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">

      <div className="h-72 bg-gray-300"></div>

      <div className="p-6">

        <div className="h-6 bg-gray-300 rounded w-3/4"></div>

        <div className="h-4 bg-gray-200 rounded w-full mt-4"></div>

        <div className="h-4 bg-gray-200 rounded w-2/3 mt-2"></div>

        <div className="flex justify-between items-center mt-6">

          <div className="h-6 w-20 bg-gray-300 rounded"></div>

          <div className="h-10 w-28 bg-purple-200 rounded-lg"></div>

        </div>

      </div>

    </div>
  );
}