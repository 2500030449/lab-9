import { useState } from "react";
import ProductCard from "./ProductCard";
import CartSummary from "./CartSummary";

function ProductList() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Headphones", price: 150 },
    { id: 4, name: "Smart Watch", price: 250 },
    { id: 5, name: "Keyboard", price: 80 },
    { id: 6, name: "Mouse", price: 40 }
  ];

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div>
      <h2>Product List</h2>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      <CartSummary cartCount={cartCount} />
    </div>
  );
}

export default ProductList;