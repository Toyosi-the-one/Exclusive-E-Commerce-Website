import Link from "next/link";
import React from "react";

const FooterLink = ({
  children,
  href = "#",
}: {
  children: React.ReactNode;
  href?: string;
}) => {
  return (
    <li className="text-[#FAFAFA]">
      <Link href={href}>{children}</Link>
    </li>
  );
};

export default FooterLink;
