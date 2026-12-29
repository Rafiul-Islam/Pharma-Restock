"use client";

import Link from "next/link";

const FooterColumn = ({title, links}: { title: string, links: { label: string, href: string }[] }) => {
  return (
    <div className="flex flex-col">
      <h3 className="text-xs font-bold tracking-widest text-gray-400 mb-3 uppercase">{title}</h3>
      <ul className="space-y-2">
        {links.map((link, idx) => (
          <li key={idx}>
            <Link href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;