import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CoinsBanner = () => {
 const navigate =  useNavigate()
  return (
    <div
      className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #4B0082 0%, #6A0DAD 50%, #8B00FF 100%)",
      }}
    >
      {/* Decorative Background Lights */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-300/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-purple-400/20 blur-[150px] rounded-full"></div>

      {/* Left Side: Text Content */}
      <motion.div
        
        className="relative z-10 text-center md:text-left max-w-xl text-white space-y-6"
      >
        <h3 className="tracking-[6px] text-sm md:text-base font-semibold text-yellow-300"
        >
          INTRODUCING
        </h3>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
        >
          CADBURY <br /> DAIRY MILK <br /> COINS
        </h1>

        <p className="text-gray-200 text-lg md:text-xl leading-relaxed"
        >
          The golden treats that melt hearts every season.
          Unwrap joy and share the festive sweetness.
        </p>

        <button
          onClick={()=> navigate("/Gifting")}
          
         className="w-fit px-6 py-3 bg-gradient-to-r from-yellow-300 to-yellow-200 text-purple-900 font-semibold rounded-full shadow-lg hover:shadow-yellow-400/50 transition-all duration-300 ">
          Discover more
        </button>
      </motion.div>

      {/* Right Side: Animated Image */}
      <motion.img
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1 }}
        src="https://www.broadwaycandy.com/cdn/shop/files/CandyGoldMilkChocolateBag2_1080x.jpg?v=1728370136"
        alt="coin"
        className="relative z-10 h-[60vh] md:h-[80vh] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] mt-10 md:mt-0 hover:scale-105 transition-transform duration-700 animate-[float_3s_ease-in-out_infinite] rounded-2xl"
      />

      {/* Floating Animation Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
};

export default CoinsBanner;
