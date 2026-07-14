"use client";

import { motion } from "framer-motion";

export default function CreativePage() {
  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-4xl"
      >

        <h1 className="text-4xl font-bold text-green-700 text-center">
          Creative Mode 🎨
        </h1>


        <p className="text-center text-gray-600 mt-4">
          Transform your waste into beautiful creations.
        </p>


        <div className="mt-8 bg-green-100 p-6 rounded-xl text-center">

          <h2 className="text-2xl font-bold">
            Selected Waste
          </h2>

          <p className="text-3xl mt-3">
            Plastic Bottle ♻️
          </p>

        </div>



        <div className="mt-8 grid md:grid-cols-3 gap-6">


          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="font-bold text-xl">
              🪴 Project
            </h3>

            <p className="mt-3 text-gray-600">
              Bottle Plant Holder
            </p>

          </div>



          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="font-bold text-xl">
              🧰 Materials
            </h3>

            <p className="mt-3 text-gray-600">
              Paint, soil, plants, tools
            </p>

          </div>



          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="font-bold text-xl">
              ⏳ Steps
            </h3>

            <p className="mt-3 text-gray-600">
              Cut → Decorate → Plant
            </p>

          </div>


        </div>


        <button className="mt-10 w-full bg-green-700 text-white py-3 rounded-full font-bold">
          Save Creation ❤️
        </button>


      </motion.div>

    </section>
  );
}