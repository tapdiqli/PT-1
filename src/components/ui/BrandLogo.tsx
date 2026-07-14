import Image from "next/image";

interface BrandLogoProps {
  initials: string;
  gradient: string;
  logo?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeMap = {
  sm: "h-24 w-40 text-sm rounded-lg",
  md: "h-24 w-40 text-lg rounded-xl",
  lg: "h-24 w-40 text-2xl rounded-2xl",
};

export function BrandLogo({ initials, gradient, logo, size = "md", label }: BrandLogoProps) {
  if (logo) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden  ${sizeMap[size]}`}
        role="img"
        aria-label={label ? `Logótipo ${label}` : "Logótipo"}
      >
        <Image
          src={logo}
          alt={label || "Logótipo"}
          fill
          unoptimized
          className="object-contain"
          sizes="(max-width: 768px) 160px, 160px"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br font-display font-bold text-white shadow-md ${gradient} ${sizeMap[size]}`}
      role="img"
      aria-label={label ? `Logótipo ${label}` : "Logótipo"}
    >
      {initials}
    </div>
  );
}
