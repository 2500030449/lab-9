import { render, screen, fireEvent } from "@testing-library/react";
import ProductList from "../components/ProductList";

test("adds product to cart when button clicked", () => {
  render(<ProductList />);

  const button = screen.getAllByText("Add to Cart")[0];

  fireEvent.click(button);

  expect(screen.getByText(/Cart Items:/)).toBeInTheDocument();
});