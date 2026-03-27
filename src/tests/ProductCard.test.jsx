import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard";

test("renders product name and price", () => {
  render(<ProductCard name="Laptop" price={1000} onAdd={() => {}} />);

  expect(screen.getByText("Laptop")).toBeInTheDocument();
  expect(screen.getByText("Price: $1000")).toBeInTheDocument();
});

test("calls onAdd when button clicked", () => {
  const mockAdd = jest.fn();

  render(<ProductCard name="Laptop" price={1000} onAdd={mockAdd} />);

  fireEvent.click(screen.getByText("Add to Cart"));

  expect(mockAdd).toHaveBeenCalledTimes(1);
});