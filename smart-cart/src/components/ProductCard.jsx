import { useCart } from "../context/CartContext";
import Button from "./Button";
import Badge from "./Badge";

export default function ProductCard({ product }) {
  const { cart, addItem } = useCart();
  const cartItem = cart.find((i) => i.id === product.id);
  const inCart = cartItem ? cartItem.quantity : 0;
  const outOfStock = product.stock === 0;
  const maxReached = inCart >= 10;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.name)}`;
          }}
        />
        {outOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-sm bg-red-600 px-3 py-1 rounded">
              Out of Stock
            </span>
          </div>
        )}
        <span className="absolute top-2 left-2">
          <Badge label={product.category} color="blue" />
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight">{product.name}</h3>
        <p className="text-indigo-600 font-bold text-lg">₹{product.price.toLocaleString("en-IN")}</p>

        <div className="text-xs text-gray-500">
          {outOfStock ? (
            <span className="text-red-500 font-medium">Unavailable</span>
          ) : (
            <span>{product.stock} in stock</span>
          )}
        </div>

        <div className="mt-auto pt-2">
          {inCart > 0 && (
            <p className="text-xs text-green-600 mb-1 font-medium">
              ✓ {inCart} in cart{maxReached ? " (max)" : ""}
            </p>
          )}
          <Button
            onClick={() => addItem(product)}
            disabled={outOfStock || maxReached}
            className="w-full text-sm"
          >
            {outOfStock ? "Out of Stock" : maxReached ? "Max Reached" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}
