import Link from "next/link";
import { Eye, MapPin, Store, Trash2 } from "lucide-react";
import { Shop } from "@/types/shop";
import { USER_ROUTES } from "@/constants/user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  shop: Shop;
  onDelete: (shop: Shop) => void;
}

const ShopCard = ({ shop, onDelete }: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Store className="h-5 w-5 text-primary" />
        </div>
        <CardTitle className="flex-1 text-base">{shop.name}</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          aria-label={`Delete ${shop.name}`}
          onClick={() => onDelete(shop)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-1.5 text-sm text-muted-foreground">
        <p>{shop.area}, {shop.city}</p>
        <p>{shop.district}</p>
        <div className="flex items-start gap-1.5 pt-1">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{shop.address}</span>
        </div>
        <div className="pt-3">
          <Button variant="outline" size="sm" className="w-full" asChild>
            <Link href={USER_ROUTES.SHOP_DETAILS(shop.id)}>
              <Eye className="h-4 w-4" />
              View
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShopCard;
