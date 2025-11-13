import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CartExplore = () => {
  const [hovered, setHovered] = useState(null);

  const chocolates = [
    {
      name: "Caramel Delight",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS7a39gYYYLYFgekVDesWBmZcE-FAY5I0f7cOwNqC-XOYV6mq12smxTslU4lchUXjLVGo&usqp=CAU",
    },
    {
      name: "Hazelnut Heaven",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2cFvMFef8OJ0tPZPcAWeGu2de_siEodTrMvQBWdS8GTXC_pWFhysCWdbQ1m4ThpS6gjE&usqp=CAU",
    },
    {
      name: "Dark Fantasy",
      img: "https://hungryforever.net/wp-content/uploads/2016/01/feature-image-chocolate-metal.jpg",
    },
    {
      name: "Silky Milk",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU2HeudIBYGyCE17J85eLDjzH-Uq-QaRGDYbrZt4OTUuopAQ4H_EgKF9yyUm29OmaHJcE&usqp=CAU",
    },
    {
      name: "Crunch Bliss",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxqaJvRM1GxfE73W9WXA9Ub7UDoVNNy2DbTb_tf9CVhSsaK7QYKFnV-1yWGCaoK-r9rhE&usqp=CAU",
    },
    {
      name: "Choco Dream",
      img: "https://eternalsmoke.com/cdn/shop/products/choco-dream_37128366-f6cc-4220-8ab3-14bab56efec6_600x.jpg?v=1657023294",
    },
  ];

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center text-center text-white overflow-hidden">
      {/* 🎥 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://cdn.pixabay.com/vimeo/763159757/cocoa-140409.mp4?width=640&hash=49c245e34a1b763144bbf490f0d88eb90c62e4e5"
      ></video>

      {/* Dark Overlay for Contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* 🍫 Chocolate Circle + Text */}
      <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 px-6 z-10">
        {/* 🍬 Rotating Chocolate Circle */}
        <div
          className={`relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-full transition-all duration-700 ${
            hovered ? "" : "animate-spin-slow"
          }`}
        >
          {chocolates.map((item, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered(null)}
              className="absolute h-20 w-20 md:h-24 md:w-24 rounded-full shadow-lg shadow-black/40 border border-white/20 hover:scale-125 transition-transform duration-300 bg-cover bg-center"
              style={{
                transform: `rotate(${(i * 360) / chocolates.length}deg) translate(${
                  window.innerWidth < 768 ? "7rem" : "9rem"
                }) rotate(-${(i * 360) / chocolates.length}deg)`,
                backgroundImage: `url(${item.img})`,
              }}
            ></div>
          ))}
        </div>

        {/* ✨ Animated Text */}
        <div className="max-w-xs md:max-w-md text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.h1
              key={hovered || "Explore"}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold mb-3"
            >
              {hovered || "Explore Chocolates"}
            </motion.h1>

            <motion.p
              key={hovered ? hovered + "-desc" : "default-desc"}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="text-lg md:text-xl text-white/90"
            >
              {hovered
                ? `Indulge in our ${hovered} — crafted with love and luxury.`
                : "Hover or tap a chocolate to discover your next favorite flavor!"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default CartExplore;
