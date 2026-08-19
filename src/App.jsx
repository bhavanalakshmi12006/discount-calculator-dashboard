import { useState } from "react";
import "./App.css";

function App() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState(null);

  const calculateDiscount = () => {
    const originalPrice = Number(price);
    const discountPercentage = Number(discount);

    if (
      originalPrice <= 0 ||
      discountPercentage < 0 ||
      discountPercentage > 100
    ) {
      alert("Enter valid values");
      return;
    }

    const discountAmount =
      (originalPrice * discountPercentage) / 100;

    const finalPrice =
      originalPrice - discountAmount;

    setResult({
      discountAmount,
      finalPrice,
    });
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>Discount Calculator</h1>

        <label>Original Price</label>

        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label>Discount Percentage</label>

        <input
          type="number"
          placeholder="Enter discount %"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
        />

        <button onClick={calculateDiscount}>
          Calculate Discount
        </button>

        {result && (
          <div className="result">
            <p>
              Discount Amount:
              ₹{result.discountAmount.toFixed(2)}
            </p>

            <p>
              Final Price:
              ₹{result.finalPrice.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;