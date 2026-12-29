import Link from "next/link";
import Image from "next/image";
import {LOGO_SIZE} from "@/constants/navbar";

const FooterLogo = () => (
  <Link href="/" className="flex items-center gap-2">
    <Image
      className="object-contain"
      src="/images/logo-white.png"
      alt="Pharma Restock Logo"
      width={LOGO_SIZE.width}
      height={LOGO_SIZE.height}
      priority
    />
  </Link>
);

export default FooterLogo;
