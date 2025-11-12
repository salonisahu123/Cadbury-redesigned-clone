import React from "react";
import { motion } from "framer-motion";
import AboutPage2 from "./AboutPage2";
import CoinsBanner from "./CoinsBanner";
import Video from "./Video";
import TwirlWhite from "./TwirlWhite";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";


const About = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-hidden">
      {/* Section 1 */}
      <div className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 py-12 sm:py-16 bg-gradient-to-r from-amber-200 to-amber-400 min-h-screen">
        {/* Left Section */}
        <motion.div
          className="w-full md:w-1/2 space-y-5 sm:space-y-6 text-center md:text-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-800 leading-snug sm:leading-tight">
            The Secret Santa Postal Service is back 🎁
          </h1>

          <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
            We’re busy sending free chocolate bars from our Postal Service.
            Keep your eyes peeled for our posters and you can send a chocolate
            bar in secret to someone special.
          </p>

          <motion.button
            onClick={() => navigate("/Explore")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-purple-700 text-white px-5 py-2 sm:px-6 sm:py-3 rounded-xl font-semibold hover:bg-purple-800 transition-all duration-300 shadow-md sm:shadow-lg"
          >
            Discover more
          </motion.button>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.img
            src="https://png.pngtree.com/png-vector/20240528/ourmid/pngtree-chocolate-bar-splash-png-image_12537568.png"
            alt="Gift box"
            className="w-52 sm:w-[60vw] md:w-[30vw] max-w-md rounded-full h-auto drop-shadow-md"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 200 }}
          />
        </motion.div>
      </div>

      {/* Section 2 */}
      <AboutPage2 />

      {/* Section 3 */}
      <Video />

      {/* Section 4 */}
      <CoinsBanner />

      {/* Section 5 */}
      <TwirlWhite />

      {/* Section 6 */}
      <Footer/>
    </div>
  );
};

export default About;
