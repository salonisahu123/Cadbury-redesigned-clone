import React from "react";
import { motion } from "framer-motion";
import CartExplore from "../Pages/CartExplore";
import { useNavigate } from "react-router-dom";

const Explore = () => {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-hidden"> {/* ✅ Only hide horizontal scroll */}
      <motion.div
        className="h-[87vh] w-full flex flex-col items-end justify-end text-right px-10 py-14 gap-4 relative"
        style={{
          backgroundImage:
            "url('https://thecadburychocolatier.wordpress.com/wp-content/uploads/2012/02/cadbury-background1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <motion.div
          className="relative z-10 text-right"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1
            className="text-yellow-300 text-5xl font-bold mb-3"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Explore Cadbury World
          </motion.h1>

          <motion.p
            className="text-white max-w-lg ml-auto text-lg"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Discover the delicious world of Cadbury and experience the magic of
            chocolate.
          </motion.p>
        </motion.div>

        <motion.button
          onClick={() => navigate("/")}
          className="relative z-10 mt-4 px-6 py-2 bg-yellow-400 text-purple-900 font-bold rounded-full shadow-lg hover:shadow-yellow-500/50 hover:scale-110 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          ← Back
        </motion.button>
      </motion.div>

      <CartExplore />
    </div>
  );
};

export default Explore;
