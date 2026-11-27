import { useContext, useState } from "react";
import { Link } from "react-router";
import { IslamiBank } from "../../../Context/BankBallance";

// let [studnet, setStudnet] = useState(54);

const Home = () => {
  let bankDAta = useContext(IslamiBank);
  console.log(bankDAta);

  return (
    <div className="bg-orange-50 min-h-screen">
      {/* Hero Section */}

  
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🍕 Delicious Food, Delivered Fast
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Enjoy Your
              <span className="text-orange-500"> Favorite Food </span>
              Anytime!
            </h1>

            <p className="text-gray-500 mt-6 text-lg leading-relaxed max-w-lg">
              Discover delicious meals from th\e best restaurants near you.
              Order your favorite food and enjoy it at your doorstep.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-orange-200 transition"
              >
                Order Now →
              </Link>

              <Link
                to="/menu"
                className="border border-orange-500 text-orange-600 hover:bg-orange-100 px-8 py-3.5 rounded-xl font-semibold transition"
              >
                Explore Menu
              </Link>
            </div>

            <div className="flex gap-8 mt-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">500+</h3>
                <p className="text-sm text-gray-500">Food Items</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">200+</h3>
                <p className="text-sm text-gray-500">Restaurants</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">10k+</h3>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-5 bg-orange-200 rounded-full blur-3xl opacity-50"></div>

            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
              alt="Delicious pizza"
              className="relative w-full h-[350px] md:h-[500px] object-cover rounded-[40px] shadow-2xl"
            />

            <div className="absolute bottom-6 left-4 md:-left-6 bg-white p-4 rounded-2xl shadow-xl">
              <p className="text-sm text-gray-500">Customer Rating</p>
              <h3 className="text-xl font-bold text-gray-900">⭐ 4.9/5.0</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-orange-500 font-semibold">Categories</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              Explore Our Menu
            </h2>
          </div>

          <Link
            to="/menu"
            className="text-orange-600 font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5">
          {[
            { name: "Pizza", emoji: "🍕" },
            { name: "Burger", emoji: "🍔" },
            { name: "Chicken", emoji: "🍗" },
            { name: "Pasta", emoji: "🍝" },
            { name: "Dessert", emoji: "🍰" },
            { name: "Drinks", emoji: "🥤" },
          ].map((category) => (
            <div
              key={category.name}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
            >
              <div className="text-5xl mb-4">{category.emoji}</div>
              <h3 className="font-bold text-gray-800">{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Foods */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-orange-500 font-semibold">Our Popular Foods</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Best Selling Dishes
          </h2>
          <p className="text-gray-500 mt-3">
            Discover our most loved and delicious food items.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Cheese Pizza",
              price: 450,
              rating: "4.9",
              image: "photo-1513104890138-7c749659a591",
            },
            {
              name: "Chicken Burger",
              price: 250,
              rating: "4.8",
              image: "photo-1568901346375-23c9450c58cd",
            },
            {
              name: "Chicken Pasta",
              price: 350,
              rating: "4.7",
              image: "photo-1473093295043-cdd812d0e601",
            },
            {
              name: "Fried Chicken",
              price: 300,
              rating: "4.9",
              image: "photo-1626082927389-6cd097cdc6ec",
            },
          ].map((food) => (
            <div
              key={food.name}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition group"
            >
              <div className="overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${food.image}?w=500`}
                  alt={food.name}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-800">
                    {food.name}
                  </h3>
                  <span className="text-sm text-yellow-500 font-semibold">
                    ⭐ {food.rating}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-5">
                  <p className="text-xl font-bold text-orange-600">
                    ৳{food.price}
                  </p>

                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition">
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-orange-500 rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden">
          <div className="text-white">
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              Special Offer 🔥
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold mt-6">
              Get 30% OFF
              <br />
              Your First Order!
            </h2>

            <p className="mt-4 text-orange-100">
              Enjoy delicious food with amazing discounts.
            </p>

            <Link
              to="/menu"
              className="inline-block mt-7 bg-white text-orange-600 px-8 py-3 rounded-xl font-bold hover:bg-orange-50 transition"
            >
              Order Now →
            </Link>
          </div>

          <div className="text-[130px] md:text-[190px] leading-none">🍔</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
