import { Shop } from "@/types/shop";
import { Card, CardContent } from "@/components/ui/card";
import ShopCardIcon from "@/components/ShopCard/components/ShopCardIcon";
import ShopCardDeleteButton from "@/components/ShopCard/components/ShopCardDeleteButton";
import ShopCardInfo from "@/components/ShopCard/components/ShopCardInfo";
import ShopCardViewLink from "@/components/ShopCard/components/ShopCardViewLink";

interface Props {
  shop: Shop;
  onDelete: (shop: Shop) => void;
}

const ShopCard = ({ shop, onDelete }: Props) => {
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-primary/15 opacity-70 transition-transform duration-300 group-hover:scale-110" />

      <ShopCardDeleteButton shop={shop} onDelete={onDelete} />

      <CardContent className="relative flex flex-1 flex-col gap-2 p-5">
        <ShopCardIcon />
        <ShopCardInfo shop={shop} />
        <ShopCardViewLink shopId={shop.id} />
      </CardContent>
    </Card>
  );
};

export default ShopCard;
