import { notFound } from "next/navigation";
import AddRepresentativeForm from "@/app/(user)/shops/[shopId]/representatives/add/AddRepresentativeForm";

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddRepresentativeResolver = async ({ params }: Props) => {
  const { shopId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId)) {
    notFound();
  }

  return <AddRepresentativeForm shopId={parsedShopId} />;
};

export default AddRepresentativeResolver;
