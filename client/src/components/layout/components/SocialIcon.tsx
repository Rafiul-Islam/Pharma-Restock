import {ReactNode} from "react";
import Link from "next/link";

const SocialIcon = ({ icon, href }: { icon: ReactNode, href: string }) => (
  <Link href={href} className="text-white hover:text-[#84CC16] transition-colors">
    {icon}
  </Link>
);

export default SocialIcon;