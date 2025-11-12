import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; 

const CartExplore = () => {
  const [hovered, setHovered] = useState(null);

  const chocolates = [
    {
      name: "Caramel Delight",
      deg: 0,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS7a39gYYYLYFgekVDesWBmZcE-FAY5I0f7cOwNqC-XOYV6mq12smxTslU4lchUXjLVGo&usqp=CAU",
    },
    {
      name: "Hazelnut Heaven",
      deg: 60,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2cFvMFef8OJ0tPZPcAWeGu2de_siEodTrMvQBWdS8GTXC_pWFhysCWdbQ1m4ThpS6gjE&usqp=CAU",
    },
    {
      name: "Dark Fantasy",
      deg: 120,
      img: "https://hungryforever.net/wp-content/uploads/2016/01/feature-image-chocolate-metal.jpg",
    },
    {
      name: "Silky Milk",
      deg: 180,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU2HeudIBYGyCE17J85eLDjzH-Uq-QaRGDYbrZt4OTUuopAQ4H_EgKF9yyUm29OmaHJcE&usqp=CAU",
    },
    {
      name: "Crunch Bliss",
      deg: 240,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxqaJvRM1GxfE73W9WXA9Ub7UDoVNNy2DbTb_tf9CVhSsaK7QYKFnV-1yWGCaoK-r9rhE&usqp=CAU",
    },
    {
      name: "Choco Dream",
      deg: 300,
      img: "data:image/jpeg;base64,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",
    },
  ];

    return (
    <div className="h-screen w-full flex items-center justify-center gap-40 bg-amber-800 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute w-[700px] h-[700px] rounded-full  bg-white/10 blur-3xl animate-pulse"></div>

      {/* Rotating Circle */}
      <div
        className={`relative w-80 h-80 flex items-center  justify-center rounded-full transition-all duration-700 ${
          hovered ? "" : "animate-spin-slow"
        }`}
      >
        {chocolates.map((item, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(item.name)}
            onMouseLeave={() => setHovered(null)}
            className="absolute h-24 w-24 rounded-full shadow-lg shadow-black/40 border border-white/20 hover:scale-125 transition-transform duration-300 bg-cover bg-center"
            style={{
              transform: `rotate(${item.deg}deg) translate(9rem) rotate(-${item.deg}deg)`,
              backgroundImage: `url(${item.img})`,
            }}
          ></div>
        ))}
      </div>

      {/* 🌟 Animated Text on Right Side */}
      <div className="min-w-[250px] text-center flex flex-col items-start ">
        <AnimatePresence mode="wait">
          <motion.h1
            key={hovered || "Chocolate"}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-extrabold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.7)]"
          >
            {hovered || "Chocolate"}
          </motion.h1>

          <motion.p
            key={(hovered || "Chocolate") + "-desc"}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-lg text-white/80 mt-2"
          >
            {hovered
              ? "Rich & creamy delight — melts in your mouth!"
              : "Hover on any chocolate to explore!"}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );

};

export default CartExplore;
