import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link
      className="brand"
      href="/"
      prefetch={false}
      aria-label="Dixora ana sayfa"
    >
      <Image
        src="/brand/dixora-mark.svg"
        width={32}
        height={32}
        alt=""
        unoptimized
      />
      <span translate="no">Dixora</span>
    </Link>
  );
}
