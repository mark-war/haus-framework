import { getPropertyBySlug } from "services/properties.service";
import PropertyDetail from "components/PropertyDetail";

interface Props {
  params: { slug: string };
}

export default async function PropertyPage({ params }: Props) {
  const property = await getPropertyBySlug(params.slug);

  if (!property) return <p className="p-8 text-center">Property not found.</p>;

  return <PropertyDetail property={property} />;
}
