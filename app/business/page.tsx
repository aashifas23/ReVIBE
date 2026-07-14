"use client";

import { motion } from "framer-motion";

export default function BusinessPage() {
  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-4xl"
      >

        <h1 className="text-4xl font-bold text-green-700 text-center">
          Business Mode 💼
        </h1>


        <p className="text-center text-gray-600 mt-4">
          Discover how your waste can become a valuable product.
        </p>


        <div className="mt-8 bg-green-100 p-6 rounded-xl text-center">

          <h2 className="text-2xl font-bold">
            Waste Material
          </h2>

          <p className="text-3xl mt-3">
            Plastic Bottle ♻️
          </p>

        </div>



        <div className="grid md:grid-cols-3 gap-6 mt-8">


          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="text-xl font-bold">
              💡 Product Idea
            </h3>

            <p className="mt-3 text-gray-600">
              Eco-friendly plant pots
            </p>

          </div>



          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="text-xl font-bold">
              💰 Value Estimate
            </h3>

            <p className="mt-3 text-gray-600">
              ₹100 - ₹300 per product
            </p>

          </div>



          <div className="bg-gray-50 p-6 rounded-xl">

            <h3 className="text-xl font-bold">
              📈 Selling Plan
            </h3>

            <p className="mt-3 text-gray-600">
              Online store + eco markets
            </p>

          </div>


        </div>


        <button className="mt-10 w-full bg-green-700 text-white py-3 rounded-full font-bold">
          Create Business Plan 🚀
        </button>


      </motion.div>

    </section>
  );
}