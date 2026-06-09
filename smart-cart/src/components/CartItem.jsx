import { useCart } from "../context/CartContext";
import Button from "./Button";
import Badge from "./Badge";

export default function CartItem({ item }) {
  const { increase, decrease, removeItem } = useCart();
  const subtotal = item.price * item.quantity;
  const showBulkBadge = item.quantity >= 5;

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
        onError={(e) => {
          e.target.src = `https://placehold.co/64x64?text=IMG`;
        }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
          {showBulkBadge && <Badge label="🔥 Bulk Order" color="orange" />}
        </div>
        <p className="text-xs text-gray-500 mt-0.5">₹{item.price.toLocaleString("en-IN")} each</p>
        <p className="text-indigo-600 font-bold text-sm mt-1">
          ₹{subtotal.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <Button
          variant="ghost"
          onClick={() => decrease(item.id)}
          className="w-8 h-8 p-0 flex items-center justify-center text-lg"
        >
          −
        </Button>
        <span className="w-6 text-center font-semibold text-sm">{item.quantity}</span>
        <Button
          variant="ghost"
          onClick={() => increase(item.id)}
          disabled={item.quantity >= 10}
          className="w-8 h-8 p-0 flex items-center justify-center text-lg"
        >
          +
        </Button>
      </div>

      <Button
        variant="danger"
        onClick={() => removeItem(item.id)}
        className="text-xs px-2 py-1 flex-shrink-0"
      >
        Remove
      </Button>
    </div>
  );
}
