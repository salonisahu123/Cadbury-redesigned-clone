import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CadburyStories = () => {
  const { scrollY } = useScroll();
  const floatLeft = useTransform(scrollY, [0, 300], [0, 40]);
  const floatRight = useTransform(scrollY, [0, 300], [0, -40]);

  const cards = [
    {
      title: "CADBURY FC",
      image: "https://images.ctfassets.net/pmzhtobns06n/23ZnoyRjhbNjJUTcqRjUIG/5bb269409db3b9e227ed76c5e801ddb3/CadburyFC_296x222px.jpg?fm=webp&q=80",
    },
    {
      title: "CADBURY WORLD",
      image: "https://images.ctfassets.net/pmzhtobns06n/4tqSwI60Bmsmjp8hoCCORY/bd6ec8d5b0b854d9e18949b9b136c4cc/image.png?fm=webp&q=80",
    },
    {
      title: "CADBURY FOUNDATION",
      image: "https://images.ctfassets.net/pmzhtobns06n/6FOWlDz1qIYA1tKRDzsb0S/f51cc423935a4c49e6d488eacf0366f5/unnamed__15_.png?fm=webp&q=80",
    },
    {
      title: "CADBURY GIFTS DIRECT",
      image: "https://images.ctfassets.net/pmzhtobns06n/xakcuziSqXFjZVhrotHZ5/7f557903c53a528cb058c5f6212a9135/Replace_image.png?fm=webp&q=80",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-[#E8D8F0] overflow-hidden">

      <motion.img
        src="/choco1.png"
        alt=""
        style={{ y: floatLeft }}
        className="absolute left-10 top-12 w-28 opacity-90"
      />

      <motion.img
        src="/choco2.png"
        alt=""
        style={{ y: floatRight }}
        className="absolute right-14 top-0 w-32 opacity-90"
      />

      <div className="max-w-5xl mx-auto text-center px-6 relative">
        <h1 className="text-5xl md:text-6xl font-bold text-[#4B1F6A] mb-6">
          @CADBURYUK STORIES
        </h1>

        <p className="text-[#4B1F6A] text-lg max-w-2xl mx-auto mb-14 leading-relaxed">
          We love it when you share a Cadbury moment! Follow us on Instagram to share your stories.
        </p>

        <div className="flex justify-center gap-10 mb-20">

        <a
          href="https://www.instagram.com/its_coding_dream?igsh=MTc5MmdqbDhxZGw3Mw=="
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://images.ctfassets.net/pmzhtobns06n/GrJZaUSS3PNgY6ODFKekc/95b566e0f86b0a9aa52a3527be76fbf9/Instagram.png?fm=webp&q=80"
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EEDB95] to-[#C69A43] flex items-center justify-center shadow-lg hover:scale-110 transition"
            alt="Instagram"
          />
        </a>


            <a
    href="https://www.linkedin.com/in/saloni-sahu-835a34323"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSEuLazNu4CJN3vcYrLEPK9dUCeP5rIgUf52gBXBOBoXeYJcnH1"
      className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EEDB95] to-[#C69A43] flex items-center justify-center shadow-lg hover:scale-110 transition"
      alt="LinkedIn"
    />
  </a>
        </div>
      </div>

      {/* WHY NOT VISIT */}
      <section className="w-full bg-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-purple-800 mb-14">
            WHY NOT VISIT
          </h2>
<div className="w-50vw group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 transition-all duration-500 gap-5 hover:gap-15">
  {cards.map((card, index) => (
    <div
      key={index}
      className="bg-purple-800 rounded-3xl shadow-xl overflow-hidden  cursor-pointer transition-all duration-500 transform hover:-translate-y-3 "
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="h-56 overflow-hidden">
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover transition duration-500 hover:scale-110"
        />
      </div>

      <div className="py-8 px-6">
        <h3 className="text-white text-xl font-bold tracking-wide">
          {card.title}
        </h3>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>
      <img className="absolute bottom-2 right-10" src="pieces.png" alt="" />
      {/* <img className="top-[2vh] w-[50%] absolute z-20 " src="chocologo.png" alt="" /> */}

    </section>
  );
};

export default CadburyStories;
