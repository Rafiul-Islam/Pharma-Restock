"use client";

import Link from "next/link";
import {useTranslation} from "react-i18next";

const FooterColumn = ({titleKey, links}: { titleKey: string, links: { labelKey: string, href: string }[] }) => {
  const {t} = useTranslation();

  return (
    <div className="flex flex-col">
      <h3 className="text-xs font-bold tracking-widest text-gray-400 mb-3 uppercase">{t(titleKey)}</h3>
      <ul className="space-y-2">
        {links.map((link, idx) => (
          <li key={idx}>
            <Link href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">
              {t(link.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;