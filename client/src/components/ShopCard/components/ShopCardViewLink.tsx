import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { USER_ROUTES } from "@/constants/user";

interface Props {
  shopId: number;
}

const ShopCardViewLink = ({ shopId }: Props) => {
  return (
    <Link
      href={USER_ROUTES.SHOP_DETAILS(shopId)}
      className="mt-2 ml-2 flex items-center justify-between rounded-lg border px-3 py-2 pt-2.5 pl-4 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
    >
      View Details
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
};

export default ShopCardViewLink;
