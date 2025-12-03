export interface PropertyCardProps {
  image: string;
  title: string;
  price: number;
  onClick: () => void;
  variant?: "large" | "small";
}
