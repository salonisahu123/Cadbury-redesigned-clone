import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Gifting = () => { 

 const navigate =  useNavigate()

  const gifts = [
    {
      name: "Sweet Moments Box",
      price: "₹499",
      img:'https://gourmetbaklava.in/cdn/shop/files/DSC00052.jpg?v=1727837275&width=1946',
      desc: "Assorted chocolates wrapped in love.",
    },
    {
      name: "Cadbury Celebration Pack",
      price: "₹299",
      img: "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/654bb5532176070783658446/cadcelrdy2.PNG",
      desc: "A perfect gift for any occasion!",
    },
    {
      name: "Premium Silk Combo",
      price: "₹599",
      img: "https://www.madrassiweaves.com/cdn/shop/files/PremiumEthnicWearCoupleComboSet-Rama.webp?v=1734068052",
      desc: "Experience silky smooth moments together.",
    },
    {
      name: "Valentine’s Special Hamper",
      price: "₹899",
      img: "https://homafy.com/wp-content/uploads/2024/01/Romantic-Gift-Set.jpg",
      desc: "Say it with chocolates — the sweetest way!",
    },
  ];

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-purple-900 to-purple-700 flex flex-col items-center justify-center py-20 px-5"
      style={{
        backgroundImage:
          "url('https://imgs.search.brave.com/WaRuCdGdphJcj7HxNJiYcENxflmQAL_U8vjJ5OXpr2k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9jbG9zZXVwLW1l/bHRlZC1jaG9jb2xh/dGUtZHJpcHBpbmct/ZG93bi1zdXJmYWNl/XzcyODQxOC0xMjIy/MS5qcGc_c2l6ZT02/MjYmZXh0PWpwZw')",
        backgroundSize: "cover",
        backgroundBlendMode: "overlay",
      }}
    >
      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold text-white mb-10 drop-shadow-lg text-center"
      >
        🎁 Cadbury Gifting Collection
      </motion.h1>

      {/* Gifts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl">
        {gifts.map((gift, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl text-center shadow-lg border border-white/20 hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={gift.img}
              alt={gift.name}
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h2 className="text-2xl font-semibold text-white">{gift.name}</h2>
            <p className="text-purple-200 text-sm mt-2 mb-3">{gift.desc}</p>
            <p className="text-xl font-bold text-yellow-300 mb-4">{gift.price}</p>
            <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 hover:scale-105 transition-all duration-300">
              Buy Now
            </button>
          </motion.div>
        ))}
      </div>

      {/* Back Button */}
      <button
        onClick={()=>navigate("/")}
      className="mt-16 px-6 py-2 bg-purple-800 text-white rounded-full shadow-md hover:bg-purple-900 hover:scale-105 transition-all duration-300">
        ← Back
      </button>
    </div>
  );
};

export default Gifting;
