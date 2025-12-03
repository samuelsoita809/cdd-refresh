import { FC } from "react";
import { Button, Card, CardMedia, CardContent, Typography } from "@mui/material";
import { PropertyCardProps } from "./PropertyCard.types";

const sizeClasses = {
  large: "w-full max-w-[380px]",
  small: "w-full max-w-[260px]"
};

export const PropertyCard: FC<PropertyCardProps> = ({
  image,
  title,
  price,
  onClick,
  variant = "large"
}) => {
  return (
    <Card className={`shadow-md rounded-xl overflow-hidden ${sizeClasses[variant]}`}>
      <CardMedia component="img" height={variant === "large" ? "200" : "140"} image={image} />

      <CardContent className="flex flex-col gap-2">
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body1" className="font-semibold text-gray-800">
          KES {price.toLocaleString()}
        </Typography>

        <Button variant="contained" color="primary" onClick={onClick}>
          View Property
        </Button>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
