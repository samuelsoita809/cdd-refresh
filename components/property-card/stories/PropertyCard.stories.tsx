import type { Meta, StoryObj } from "@storybook/react";
import { PropertyCard } from "../PropertyCard";

const meta: Meta<typeof PropertyCard> = {
  title: "Components/PropertyCard",
  component: PropertyCard
};

export default meta;

export const Large: StoryObj<typeof PropertyCard> = {
  args: {
    image: "https://via.placeholder.com/400x300",
    title: "Luxury Villa in Nairobi",
    price: 12500000,
    variant: "large",
    onClick: () => console.log("Clicked")
  }
};

export const Small: StoryObj<typeof PropertyCard> = {
  args: {
    image: "https://via.placeholder.com/400x300",
    title: "Studio Apartment",
    price: 3500000,
    variant: "small",
    onClick: () => console.log("Clicked")
  }
};
