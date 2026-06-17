import { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [gst, setGst] = useState(18);

  const gstAmount =
    amount === ""
      ? 0
      : (parseFloat(amount) * parseFloat(gst)) / 100;

  const totalAmount =
    amount === ""
      ? 0
      : parseFloat(amount) + gstAmount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 flex items-center justify-center p-6">

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 text-white">

        <h1 className="text-4xl font-bold text-center mb-2">
          GST Calculator
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Fast & Accurate GST Calculation Tool
        </p>

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Amount (₹)
          </label>

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            GST Rate
          </label>

          <select
            value={gst}
            onChange={(e) => setGst(e.target.value)}
            className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none"
          >
            <option value="5">5%</option>
            <option value="12">12%</option>
            <option value="18">18%</option>
            <option value="28">28%</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">

          <div className="bg-white/15 rounded-xl p-4">
            <h3 className="text-sm text-gray-200">
              GST Amount
            </h3>

            <p className="text-2xl font-bold">
              ₹{gstAmount.toFixed(2)}
            </p>
          </div>

          <div className="bg-white/15 rounded-xl p-4">
            <h3 className="text-sm text-gray-200">
              Total Amount
            </h3>

            <p className="text-2xl font-bold">
              ₹{totalAmount.toFixed(2)}
            </p>
          </div>

        </div>

        <button
          onClick={() => {
            setAmount("");
            setGst(18);
          }}
          className="w-full py-4 rounded-xl bg-red-500 hover:scale-105 transition font-semibold mb-4"
        >
          Reset Calculator
        </button>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
          className="block text-center py-4 rounded-xl bg-blue-600 hover:scale-105 transition font-semibold"
        >
          Built for Digital Heroes
        </a>

        <div className="mt-8 text-center border-t border-white/20 pt-6">
          <h3 className="font-semibold">
            Rajiv Ranjan
          </h3>

          <p className="text-gray-300">
            sunnysinghv3@gmail.com
          </p>
        </div>

      </div>

    </div>
  );
}

export default App;