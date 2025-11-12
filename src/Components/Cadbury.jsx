import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Cadbury = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-purple-900 text-white overflow-hidden">
      
      {/* 🏠 Hero Section */}
      <section
        className="h-screen flex flex-col items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
          "url('https://images.unsplash.com/photo-1612182062028-5e7e2a64df37?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold mb-4"
        >
          Welcome to <span className="text-yellow-300">Cadbury</span>
        </motion.h1>
        <p className="text-lg mb-8 text-purple-200">
          Indulge in rich, creamy moments of joy 🍫
        </p>
        <button
          onClick={() => navigate("/gifting")}
          className="px-6 py-3 bg-yellow-400 text-purple-900 font-bold rounded-full hover:bg-yellow-300 transition-all duration-300"
        >
          Explore Gifting 🎁
        </button>
      </section>

      {/* 🍫 Product Showcase */}
      <section className="py-20 bg-purple-950 text-center">
        <h2 className="text-4xl font-bold mb-10 text-yellow-300">Our Chocolates</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-10">
          {[
            {
              name: "Dairy Milk",
              img: "https://backoffice.cadburygifting.in/media/catalog/category/Chocolate_mobile.jpg?fit=bounds&optimize=high&format=auto",
            },
            {
              name: "Silk",
              img: "https://www.giftsmyntra.com/wp-content/uploads/2020/12/chocolate22.jpg",
            },
            {
              name: "5 Star",
              img: "https://flowercakengifts.com/product-images/1595412971-1542017611DSC_6506-600x600.jpg",
            },
            {
              name: "Bournville",
              img: "https://www.celebratebigday.com/wp-content/uploads/2021/01/3-Cadbury-Bournville-Dark-Chocolate-Bar.jpg",
            },
          ].map((choco, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 p-4 rounded-2xl shadow-lg hover:shadow-xl backdrop-blur-sm"
            >
              <img
                src={choco.img}
                alt={choco.name}
                className="h-48 w-full object-cover rounded-xl mb-4"
              />
              <h3 className="text-2xl font-semibold">{choco.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ❤️ About Section */}
      <section className="py-20 px-10 bg-gradient-to-br from-purple-800 to-purple-900 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold mb-6 text-yellow-300"
        >
          About Cadbury
        </motion.h2>
        <p className="max-w-3xl mx-auto text-purple-200 text-lg leading-relaxed">
          For over 100 years, Cadbury has been spreading happiness through
          chocolates made with love, care, and the finest cocoa. Every bite is a
          celebration of togetherness, joy, and sweetness.
        </p>
      </section>

      {/* 📞 Footer */}
      <footer className="py-6 bg-purple-950 text-center border-t border-purple-700">
        <p className="text-sm text-purple-300">
          © 2025 Cadbury India | Made with 💜 by Chocolate Lovers
        </p>
      </footer>
    </div>
  );
};

export default Cadbury;
