import { render, screen, fireEvent } from "@testing-library/react";
import { PropertyCard } from "../PropertyCard";

test("renders title and price", () => {
  render(
    <PropertyCard
      image="test.jpg"
      title="Test House"
      price={5000000}
      onClick={() => {}}
    />
  );

  expect(screen.getByText("Test House")).toBeInTheDocument();
  expect(screen.getByText("KES 5,000,000")).toBeInTheDocument();
});

test("fires onClick when button is clicked", () => {
  const mockFn = vi.fn();

  render(
    <PropertyCard
      image="test.jpg"
      title="Test House"
      price={5000000}
      onClick={mockFn}
    />
  );

  fireEvent.click(screen.getByRole("button"));
  expect(mockFn).toHaveBeenCalled();
});
