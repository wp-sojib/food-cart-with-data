import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* 404 */}
        <h1 className="text-[120px] md:text-[180px] font-extrabold text-orange-500 leading-none">
          404
        </h1>

        {/* Emoji */}
        <div className="text-7xl my-6">🍔</div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-relaxed">
          Looks like this page has gone missing! Don't worry, delicious food is
          just one click away.
        </p>

        {/* Back Home Button */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 mt-8 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1"
        >
          ← Back to Home
        </Link>

        <p className="text-sm text-gray-400 mt-8">
          FoodCart © 2026. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
