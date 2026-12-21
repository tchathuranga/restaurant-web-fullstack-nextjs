import Image from "next/image";
import { ItemProps } from "@/types/item";

interface DishTileProps {
  item: ItemProps;
  /** Small line under the name: the subcategory, or the category on the "All" tab */
  label: string;
  selected?: boolean;
  /** Leave out where there is no spotlight (the All tab): the tile is then not clickable */
  onSelect?: () => void;
}

// A dish in the showcase grid. Choosing it puts it in the spotlight; the one in the spotlight
// is marked. The photo is a cut-out, so it is shown whole over a soft plate glow.
export default function DishTile({ item, label, selected = false, onSelect }: DishTileProps) {
  const Tile = onSelect ? "button" : "div";
  const buttonProps = onSelect ? { type: "button" as const, onClick: onSelect, "aria-pressed": selected } : {};

  return (
    <Tile
      {...buttonProps}
      className={`group relative flex h-full w-full flex-col items-center rounded-[1.4rem] border px-2 pb-3 pt-2 text-center transition duration-300 motion-reduce:transition-none ${
        selected
          ? "border-saffron bg-cream shadow-[0_12px_26px_rgba(194,65,12,0.18)]"
          : "border-gold/30 bg-[#fffdf8] shadow-[0_8px_20px_rgba(74,18,32,0.06)]"
      } ${
        onSelect && !selected
          ? "hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-[0_14px_28px_rgba(74,18,32,0.1)] motion-reduce:hover:translate-y-0"
          : ""
      }`}
    >
      {selected && (
        <span className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1 rounded-full bg-saffron px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ivory" />
          Showing
        </span>
      )}

      <span className="relative block aspect-[7/5] w-full">
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
            selected
              ? "bg-[radial-gradient(circle,#fff8f0_0%,#f6c98a_55%,rgba(246,201,138,0)_72%)]"
              : "bg-[radial-gradient(circle,#fff1d6_0%,#fbe1b6_52%,rgba(251,225,182,0)_71%)]"
          }`}
        />
        {/* The name below already labels the tile, so the photo needs no alt text of its own */}
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1280px) 25vw, 220px"
          className="object-contain drop-shadow-[0_8px_8px_rgba(74,18,32,0.15)] transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </span>

      <span className="font-display mt-1 px-1 text-base font-bold leading-tight text-maroon transition-colors group-hover:text-saffron-deep sm:text-lg">
        {item.title}
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">{label}</span>
    </Tile>
  );
}
