import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useDiscount } from "../hooks/useDiscount";
import Button from "../components/Button";
import Badge from "../components/Badge";

function DiscountRow({ label, amount, color = "green" }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-600 flex items-center gap-2">
        <Badge label="Discount" color={color} />
        {label}
      </span>
      <span className="text-green-600 font-medium">− ₹{amount.toFixed(2)}</span>
    </div>
  );
}

export default function Checkout() {
  const { cart } = useCart();
  const {
    originalTotal,
    rule1Saving,
    rule1Details,
    rule2Saving,
    cheapestSaving,
    cheapestItem,
    finalAmount,
  } = useDiscount(cart);

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Nothing to checkout</h2>
        <Link to="/">
          <Button>Shop Now</Button>
        </Link>
      </div>
    );
  }

  const hasAnyDiscount = rule1Saving > 0 || rule2Saving > 0 || cheapestSaving > 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h1>

      {/* Cart Summary */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-4">
        <h2 className="font-semibold text-gray-700 mb-3">Cart Summary</h2>
        <div className="divide-y divide-gray-50">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between py-2 text-sm">
              <span className="text-gray-700">
                {item.name}{" "}
                <span className="text-gray-400">× {item.quantity}</span>
              </span>
              <span className="font-medium">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h2 className="font-semibold text-gray-700 mb-4">Price Breakdown</h2>

        <div className="flex justify-between text-sm mb-3">
          <span className="text-gray-600">Original Total</span>
          <span className="font-medium">₹{originalTotal.toLocaleString("en-IN")}</span>
        </div>

        {hasAnyDiscount && (
          <div className="border-t border-dashed border-gray-200 pt-3 mb-3 flex flex-col gap-2">
            {/* Rule 1 */}
            {rule1Details.map((d) => (
              <DiscountRow
                key={d.name}
                label={`10% off "${d.name}" (qty ≥ 3)`}
                amount={d.saving}
                color="green"
              />
            ))}

            {/* Rule 2 */}
            {rule2Saving > 0 && (
              <DiscountRow
                label="5% cart discount (total > ₹5000)"
                amount={rule2Saving}
                color="blue"
              />
            )}

            {/* Option B: Cheapest item 50% off */}
            {cheapestSaving > 0 && cheapestItem && (
              <DiscountRow
                label={`50% off cheapest item "${cheapestItem.name}"`}
                amount={cheapestSaving}
                color="orange"
              />
            )}
          </div>
        )}

        {!hasAnyDiscount && (
          <p className="text-xs text-gray-400 mb-3 italic">
            No discounts applied. Add 3+ of a product or reach ₹5000 to unlock discounts.
          </p>
        )}

        <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
          <span className="font-bold text-gray-800">Final Payable Amount</span>
          <span className="font-bold text-xl text-indigo-600">
            ₹{finalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        {hasAnyDiscount && (
          <p className="text-xs text-green-600 mt-2 font-medium">
            🎉 You saved ₹{(originalTotal - finalAmount).toFixed(2)} on this order!
          </p>
        )}

        <Button className="w-full mt-4" onClick={() => alert("Order placed successfully!")}>Place Order</Button>
      </div>
    </div>
  );
}
