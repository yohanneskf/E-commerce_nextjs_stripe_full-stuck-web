import Link from "next/link";
import Image from "next/image";

interface CategoryCardProps {
  title: string;
  image: string;
  linkText: string;
  href: string;
}

export const CategoryCard = ({
  title,
  image,
  linkText,
  href,
}: CategoryCardProps) => {
  return (
    <div className="bg-white p-5 flex flex-col h-full shadow-sm">
      <h2 className="text-xl font-bold mb-3 text-black">{title}</h2>
      <div className="flex flex-col grow mb-4 min-h-[250px]">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <Link
        href={href}
        className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
      >
        {linkText}
      </Link>
    </div>
  );
};
