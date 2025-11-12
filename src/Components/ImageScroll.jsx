import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ImageScroll = () => {

 const navigate =  useNavigate()

  useEffect(() => {
    const container = document.getElementById("scrollContainer");
    const images = document.querySelectorAll(".scroll-image");

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      images.forEach((img) => {
        img.style.transform = `rotate(${scrollTop / 10}deg)`; // adjust speed here
      });
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-700 to-red-800 text-white flex items-center justify-center px-8 py-16">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Text Section */}
        <div className="space-y-6">
          <p className="tracking-[0.25em] text-sm font-medium opacity-90">
            NEW LOOK
          </p>

          <h1 className="text-6xl font-semibold leading-tight">
            CADBURY <br /> BOURNVILLE
          </h1>

          <p className="leading-relaxed text-lg opacity-95 max-w-md">
            The original smooth dark chocolate from Cadbury, now with a bold new
            look and delicious new flavours including chopped hazelnut and
            salted caramel.
          </p>

          <button 
          onClick={()=>navigate("/Cadbury")}
          className="bg-yellow-200 text-purple-900 font-semibold px-10 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-200">
            DISCOVER BOURNVILLE
          </button>
        </div>

        {/* Scroll + Rotate Image Column */}
        <div
          id="scrollContainer"
          className="w-full max-h-[600px]  overflow-y-scroll scrollbar-none p-4 space-y-6"
        >
          <img src="https://i.ytimg.com/vi/fMXksd_WrHA/maxresdefault.jpg" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="Dark_Chocolate.jpg" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://www.cadburygiftsdirect.co.uk/media/catalog/product/cache/d24a34bded6d2df740ef66d66d2112c9/b/o/bournville_classic_100g_outer_mob_opt.jpg" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://imgmediagumlet.lbb.in/media/2022/02/62035a00f8968562b85206fb_1644386816727.png" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://giftcarnation.com/cdn/shop/products/png_20220809_194358_0000.png?v=1690741435" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://www.distacart.com/cdn/shop/files/1XYNvmPC5p_960x540.png?v=1729061795" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://kiwiblossom.in/cdn/shop/products/image_803e6531-76d4-4208-af13-0ff0658098aa.jpg?v=1673382146" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://www.bbassets.com/media/uploads/p/l/40229856_19-cadbury-celebrations-dark-noir-selection-premium-quality-taste.jpg" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://www.celebratebigday.com/wp-content/uploads/2021/01/3-Cadbury-Bournville-Dark-Chocolate-Bar.jpg" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://imagedelivery.net/olI9wp0b6luWFB9nPfnqjQ/res/abillionveg/image/upload/yc8do2gevvlw2mtuzhdd/1608828893.jpg/w=640,quality=75" className="scroll-image w-full drop-shadow-2xl" alt="" />
          <img src="https://rukminim2.flixcart.com/image/704/844/xif0q/cookie-biscuit/y/q/e/-original-imah7kyyrhgxgdxz.jpeg?q=90" className="scroll-image w-full drop-shadow-2xl" alt="" />

        </div>

      </div>
    </div>
  );
};

export default ImageScroll;
