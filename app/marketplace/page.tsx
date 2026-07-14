"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function MarketplacePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-green-700 mb-4">
          🛒 ReVIBE Marketplace
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Buy and sell eco-friendly products made from waste materials ♻️
        </p>

        <div className="flex justify-center mb-10">
          <Link href="/sell">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
              ➕ Sell Product
            </button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-xl">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-500 mb-4">
              No products available yet 🛍️
            </h2>

            <p className="text-gray-400">
              Click "Sell Product" to add your first product.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                {product.image_url && (
                  <img
                    src={product.image_url}
                    alt={product.product_name}
                    className="w-full h-64 object-cover"
                  />
                )}

                <div className="p-5">
                  <h2 className="text-2xl font-bold text-green-700 mb-2">
                    {product.product_name}
                  </h2>

                  <p className="text-gray-600 mb-4">
                    {product.description}
                  </p>

                  <p className="text-3xl font-bold text-green-700 mb-2">
                    ₹{product.price}
                  </p>

                  <p className="text-gray-500 mb-5">
                    Seller: {product.seller_name}
                  </p>

                  <div className="flex gap-3">
                    <button
                      className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-semibold"
                      onClick={() =>
                        alert("Added to cart successfully!")
                      }
                    >
                      🛒 Add to Cart
                    </button>

                    <button
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
                      onClick={() =>
                        alert("Redirecting to checkout...")
                      }
                    >
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}