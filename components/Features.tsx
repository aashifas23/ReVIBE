"use client";

import { motion } from "framer-motion";

export default function Features() {

  const features = [
    {
      icon: "♻️",
      title: "Smart Waste Recognition",
      text: "Identify different waste materials and discover their potential uses."
    },
    {
      icon: "🎨",
      title: "Creative Mode",
      text: "Turn waste into unique crafts, artworks, and sustainable products."
    },
    {
      icon: "💼",
      title: "Business Mode",
      text: "Find ideas to create valuable products and start small businesses."
    },
    {
      icon: "🌍",
      title: "Eco Impact",
      text: "Reduce waste and contribute towards a cleaner planet."
    }
  ];


  return (
    <section id ="features" className="py-20 bg-white">

      <h2 className="text-4xl font-bold text-center text-green-700">
        Why Choose ReVIBE?
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12 px-10">

        {features.map((feature, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="p-6 rounded-2xl shadow-lg border bg-gray-50 text-center"
          >

            <div className="text-4xl">
              {feature.icon}
            </div>


            <h3 className="text-xl font-bold mt-4">
              {feature.title}
            </h3>


            <p className="text-gray-600 mt-3">
              {feature.text}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}