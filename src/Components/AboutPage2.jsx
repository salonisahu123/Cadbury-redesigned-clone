import React from "react";
import { useNavigate } from "react-router-dom";

const AboutPage2 = () => {
 const navigate =  useNavigate()
  return (
    <div>
      <div
      
        className="h-screen w-full flex flex-col items-end justify-end text-right px-20 py-50 gap-4"
        style={{
          backgroundImage:
            "url('https://www.shutterstock.com/image-illustration/cadbury-purple-paper-fold-background-260nw-2563406997.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h1 className="text-4xl font-bold text-indigo-700 drop-shadow-lg">
          New product
        </h1>

        <p className="text-black leading-relaxed max-w-lg drop-shadow-md">
          We’ve taken the classic, creamy taste of Cadbury Dairy Milk chocolate and added in
          something truly special — the irresistible crunch of Lotus Biscoff biscuits. The result?
          The chocolate you love, with a biscuit twist you’ll adore!
        </p>

        <button
          onClick={()=> navigate("/product")}
         className="w-fit px-6 py-3 bg-purple-700 text-white rounded-full hover:bg-purple-800 transition-all duration-300 shadow-md">
          Discover more
        </button>
        {/* <img className="absolute " src="choco.png" alt="" /> */}
      </div>
    </div>
  );
};

export default AboutPage2;
