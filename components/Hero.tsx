"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-green-50 to-green-100">

      <div className="grid md:grid-cols-2 gap-10 px-10 w-full items-center">


        {/* Left Content */}
        <div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold text-green-700"
          >
            Transform Waste Into Value 🌱
          </motion.h1>


          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg text-gray-600"
          >
            ReVIBE uses technology and creativity to turn waste materials
            into innovative ideas, products, and opportunities.
          </motion.p>


          <a href="/upload">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-green-700 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-green-800 transition"
            >
              Start Creating 🚀
            </motion.button>

          </a>


        </div>



        {/* Right Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="bg-white p-10 rounded-3xl shadow-2xl text-center"
          >

            <div className="text-7xl">
              ♻️🌱
            </div>


            <h3 className="text-3xl font-bold mt-5 text-green-700">
              ReVIBE
            </h3>


            <p className="text-gray-600 mt-3">
              Turning waste into creative opportunities.
            </p>



            <div className="mt-6 grid grid-cols-3 gap-3">

              <div className="bg-green-50 p-3 rounded-xl">
                🪴
              </div>


              <div className="bg-green-50 p-3 rounded-xl">
                🎨
              </div>


              <div className="bg-green-50 p-3 rounded-xl">
                💡
              </div>

            </div>


          </motion.div>

        </motion.div>


      </div>

    </section>
  );
}