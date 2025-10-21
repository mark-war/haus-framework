import Image from "next/image";
import Link from "next/link";
import { Property } from "models/types";

interface Props {
  property: Property;
}

export default function PropertyDetail({ property }: Props) {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>

      {/* Image gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {property.images?.map((img, idx) => (
          <div
            key={idx}
            className="relative w-full h-64 rounded overflow-hidden"
          >
            <Image
              src={img}
              alt={property.title}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Property Info */}
        <div className="flex-1 space-y-4">
          <p className="text-gray-700">
            {property.description || "No description available."}
          </p>

          <ul className="space-y-2">
            <li>
              <strong>Price:</strong> AED {property.price.toLocaleString()}
            </li>
            <li>
              <strong>Bedrooms:</strong> {property.bedrooms}
            </li>
            <li>
              <strong>Bathrooms:</strong> {property.bathrooms}
            </li>
            <li>
              <strong>Area:</strong> {property.area} sqft
            </li>
            <li>
              <strong>Status:</strong> {property.status}
            </li>
            <li>
              <strong>Amenities:</strong>{" "}
              {property.amenities?.join(", ") || "-"}
            </li>
          </ul>
        </div>

        {/* Agent Info */}
        <div className="w-full lg:w-64 bg-gray-50 p-4 rounded shadow-sm">
          <h2 className="font-semibold mb-2">Agent</h2>
          {property.agentId ? (
            <Link
              href={`/team/${property.agentId}`}
              className="text-blue-600 hover:underline"
            >
              View Agent Profile
            </Link>
          ) : (
            <p>No agent assigned.</p>
          )}
        </div>
      </div>
    </div>
  );
}
