import Image from "next/image";
import Link from "next/link";

interface SiteLogoProps {
  className?: string;
  priority?: boolean;
}

export function SiteLogo({ className = "h-8 w-auto", priority = false }: SiteLogoProps) {
  return (
    <Link href="/" className="inline-flex shrink-0" aria-label="Top Cassinos - página inicial">
      <Image
        src="/logo.png"
        alt="Top Cassinos"
        width={963}
        height={259}
        className={className}
        priority={priority}
      />
    </Link>
  );
}
