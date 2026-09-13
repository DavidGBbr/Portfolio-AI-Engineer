import Link from "next/link";
import React from "react";
import { HiMiniArrowUpCircle } from "react-icons/hi2";

const BackToTop = () => {
  return (
    <Link href="#home" className="fixed bottom-6 right-6" aria-label="Back to top">
      <HiMiniArrowUpCircle
        size={44}
        className="text-neutral-700 hover:text-accent transition-colors duration-200"
      />
    </Link>
  );
};

export default BackToTop;
