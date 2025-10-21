import { getProperties } from "services/properties.service";
import PropertiesListing from "./PropertiesListing";
import { Property } from "models/types";

// Server Component
export default async function PropertiesPage() {
  const data = await getProperties();
  const allProperties: Property[] = data.items;

  return <PropertiesListing allProperties={allProperties} />;
}
