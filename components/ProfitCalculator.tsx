"use client";

export default function ProfitCalculator({
  cost,
  sellingPrice,
}: {
  cost: string;
  sellingPrice: string;
}) {

  const investment = Number(cost.replace(/[^0-9]/g, ""));
  const price = Number(sellingPrice.replace(/[^0-9]/g, ""));

  const profit = price - investment;

  const margin =
    price > 0
      ? Math.round((profit / price) * 100)
      : 0;


  return (
    <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl p-8 shadow-xl">

      <h2 className="text-3xl font-bold text-green-700">
        💰 Profit Prediction
      </h2>


      <div className="grid md:grid-cols-3 gap-5 mt-6">


        <div className="bg-white p-5 rounded-2xl">
          <p className="font-bold">
            Investment
          </p>

          <p className="text-xl mt-2">
            ₹{investment}
          </p>
        </div>



        <div className="bg-white p-5 rounded-2xl">
          <p className="font-bold">
            Selling Price
          </p>

          <p className="text-xl mt-2">
            ₹{price}
          </p>
        </div>



        <div className="bg-green-600 text-white p-5 rounded-2xl">
          <p className="font-bold">
            Estimated Profit
          </p>

          <p className="text-xl mt-2">
            ₹{profit}
          </p>
        </div>


      </div>



      <p className="mt-6 text-lg font-semibold">
        📈 Profit Margin: {margin}%
      </p>


    </div>
  );
}