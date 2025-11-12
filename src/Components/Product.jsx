import React from "react";
import { motion } from "framer-motion";

const Product = () => {
  const CartProducts = [
    {
      name: "Dairy Milk",
      img: "https://cococart.in/cdn/shop/files/1CH1644-1.jpg?v=1709719161&width=1946",
    },
    {
      name: "5 Star",
      img: "https://img.clevup.in/43443/1663765075064_SKU-0150_0.jpeg?format=webp",
    },
    {
      name: "Perk",
      img: "https://bwg.co.in/wp-content/uploads/2024/12/perk6.webp",
    },
    {
      name: "Fuse",
      img: "https://cdn.dotpe.in/longtail/store-items/8365720/dwMPwBAl.jpeg",
    },
    {
      name: "Bournville",
      img: "https://www.celebratebigday.com/wp-content/uploads/2021/01/3-Cadbury-Bournville-Dark-Chocolate-Bar.jpg",
    },
    {
      name: "Temptations",
      img: "https://m.media-amazon.com/images/I/61IxXDcWGrL._SL1500_.jpg",
    },
    {
      name: "Celebrations",
      img: "https://m.media-amazon.com/images/I/812Nv19tf3L._AC_UF894,1000_QL80_.jpg",
    },
    {
      name: "Gems",
      img: "https://rukminim2.flixcart.com/image/704/844/xif0q/chocolate/x/6/r/-original-imahbhux7aks9hyb.jpeg?q=90",
    },
    {
      name: "Éclairs / Choclairs",
      img: "https://jollys.dm/wp-content/uploads/2020/06/JP63164.jpg",
    },
  ];

  return (
    <div className="p-10 bg-gradient-to-br from-purple-100 to-purple-200 min-h-screen text-center overflow-x-hidden">
      {/* Heading Animation */}
      <motion.h1
        className="text-4xl font-bold mb-10 text-purple-800"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        🍫 Our Products 🍫
      </motion.h1>

      {/* Product Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {CartProducts.map((product, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl p-5 cursor-pointer border border-purple-200"
          >
            <motion.img
              src={product.img}
              alt={product.name}
              className="w-full h-56 object-cover rounded-xl mb-4"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
            />
            <motion.h2
              className="text-xl font-semibold text-purple-700"
              whileHover={{ color: "#7e22ce" }}
            >
              {product.name}
            </motion.h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Product;
