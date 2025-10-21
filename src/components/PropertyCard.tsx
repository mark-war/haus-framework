import Link from "next/link";
import Image from "next/image";
import { Property } from "models/types";

interface PropertyCardProps {
  property: Property;
  compact?: boolean;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="block rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition"
    >
      <div className="relative w-full h-48">
        <Image
          src={property.images?.[0] ?? "/placeholder.jpg"}
          alt={property.title}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-t-lg"
        />
      </div>

      <div className="p-3 bg-white">
        <h3 className="text-lg font-semibold truncate">{property.title}</h3>
        <div className="text-sm text-gray-600">
          {property.bedrooms} bd • {property.bathrooms} ba • {property.area}{" "}
          sqft
        </div>
        <div className="mt-2 font-bold">
          {new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "AED",
          }).format(property.price)}
        </div>
      </div>
    </Link>
  );
}
