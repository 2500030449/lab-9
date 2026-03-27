function CartSummary({ cartCount }) {
  return (
    <div className="cart-summary">
      Cart Items: {cartCount}
    </div>
  );
}

export default CartSummary;