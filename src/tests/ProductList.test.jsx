import { render, screen } from "@testing-library/react";
import ProductList from "../components/ProductList";

test("renders product list heading", () => {
  render(<ProductList />);

  expect(screen.getByText("Product List")).toBeInTheDocument();
});