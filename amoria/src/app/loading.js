export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">

      <div className="flex flex-col items-center">

        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin"></div>

        {/* Logo */}
        <h1 className="mt-6 text-3xl font-bold text-purple-700">
          AMORIA
        </h1>

        {/* Text */}
        <p className="mt-2 text-gray-500">
          Loading...
        </p>

      </div>

    </div>
  );
}