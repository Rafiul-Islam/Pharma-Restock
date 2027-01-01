import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shop } from "@/types/shop";

interface Props {
  shop: Shop;
  onDelete: (shop: Shop) => void;
}

const ShopCardDeleteButton = ({ shop, onDelete }: Props) => {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="absolute right-2 top-2 h-8 w-8 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      aria-label={`Delete ${shop.name}`}
      onClick={() => onDelete(shop)}
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  );
};

export default ShopCardDeleteButton;
