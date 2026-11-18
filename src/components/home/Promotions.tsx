import Image from 'next/image';

interface PromotionsProps {
  image: string;
}

export default function Promotions({ image }: PromotionsProps) {
  return (
    <div className="relative w-full max-h-[80vh] overflow-hidden">
      {/* Promotions are posters with text on them, so they are never cropped: the whole image
          shows at its own shape and is only scaled down when it is taller than the screen */}
      <div className="relative w-full h-auto">
        <Image
          src={image}
          alt="Craving South Indian Flavors"
          width={1920}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto max-h-[80vh] object-contain"
        />
      </div>
    </div>
  );
}