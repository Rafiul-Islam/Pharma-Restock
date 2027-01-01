import { MapPin } from "lucide-react";
import { Shop } from "@/types/shop";

interface Props {
  shop: Shop;
}

const ShopCardInfo = ({ shop }: Props) => {
  return (
    <div className="flex-1 pl-3">
      <p className="truncate font-semibold leading-tight">{shop.name}</p>
      <p className="mt-1 truncate text-xs text-muted-foreground">
        {shop.area}, {shop.city}
      </p>
      <div className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
        <span className="line-clamp-2">
          {shop.address}
          {shop.district ? `, ${shop.district}` : ""}
        </span>
      </div>
    </div>
  );
};

export default ShopCardInfo;
