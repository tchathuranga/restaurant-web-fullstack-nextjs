import Image from "next/image";

// Photos are from Unsplash (free to use under the Unsplash License), saved locally
const highlights = [
  {
    title: "100% Pure Vegetarian & Authentic Indian Dishes",
    image: "/images/catering-highlights/pure-vegetarian.jpg",
    alt: "A vegetarian thali with paneer curry, mixed vegetables and fresh roti",
  },
  {
    title: "Customized Menu Options to Suit Your Event",
    image: "/images/catering-highlights/custom-menu.jpg",
    alt: "A decorated banquet hall set with tables and flowers for an event",
  },
  {
    title: "Professional, Timely Service with Attention to Detail",
    image: "/images/catering-highlights/professional-service.jpg",
    alt: "Neatly presented catering canapés on a banana leaf",
  },
  {
    title: "Hygienic Preparation & Fresh Ingredients",
    image: "/images/catering-highlights/fresh-ingredients.jpg",
    alt: "Fresh tomatoes, aubergines and courgettes in crates at a market",
  },
  {
    title: "Experienced Staff with a Passion for Hospitality",
    image: "/images/catering-highlights/experienced-staff.jpg",
    alt: "Chefs in caps and whites cooking in a professional kitchen",
  },
];

// Three cards on the top row and two wider ones below from lg up; two columns on
// tablets with the last card spanning the row; one column on phones
const spans = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "sm:col-span-2 lg:col-span-3",
];

export default function CateringHighlights() {
  return (
    <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {highlights.map((item, i) => (
        <li
          key={item.title}
          className={`group relative h-64 overflow-hidden rounded-[1.35rem] border border-gold/35 shadow-[0_12px_28px_rgba(74,18,32,0.12)] md:h-72 ${spans[i]}`}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 576px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/90 via-maroon-deep/35 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
             
            <h3 className="max-w-sm text-lg font-semibold leading-snug text-ivory sm:text-xl">
              {item.title}
            </h3>
            <span className="mt-3 block h-px w-12 bg-gold-soft transition-all duration-500 group-hover:w-24" />
          </div>
        </li>
      ))}
    </ul>
  );
}
