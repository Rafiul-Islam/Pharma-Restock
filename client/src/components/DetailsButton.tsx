import {Button} from "@/components/ui/button";
import Link from "next/link";

interface Props {
  title: string;
  navigateTo: string;
}

const DetailsButton = ({title, navigateTo}: Props) => {
  return (
    <Link href={navigateTo}>
      <Button variant='link' className="px-0 hover:no-underline text-primary-600">{title} &gt;</Button>
    </Link>
  );
};

export default DetailsButton;