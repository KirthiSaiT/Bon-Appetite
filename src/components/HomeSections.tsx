/* Homepage sections added in the restructure.
 * Flyer · product showcase · nutrition + featured-moments slots · journey (About) teaser · Available On · Careers call-out.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Facebook, Instagram, Pause, Play } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-cafe-data";
import PackOrder from "@/components/PackOrder";


/** Where the banners' "Shop Now" goes: the page for our pasta packs. */
export const SHOP_LINK = "/our-pasta-brand";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600";

const heading = "font-semibold leading-[1.02] text-stone-900 [overflow-wrap:break-word] min-w-0";

const pill =
  "group inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-700 active:translate-y-px text-white px-8 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors";

const imageFocus = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-orange-600";

/* ── Main banners: the designer's flyers in a slow carousel (like Hello Tempayy's hero) ── */
const banners = [
  {
    src: "/designs/banner-our-pastas.webp",
    w: 1774,
    h: 887,
    alt: "Bon Appetit Café, our pastas: artisanal, fresh, delicious. Plain, beetroot and spinach pasta packs. Premium quality, 100% veg, made with love. Available on Amazon, Flipkart and Meesho. Shop now.",
  },
  {
    src: "/designs/banner-handmade-with-love.webp",
    w: 1672,
    h: 941,
    alt: "Bon Appetit Café, handmade with love: artisanal, beetroot and spinach pasta packs beside a plate of mushroom tagliatelle. Premium quality, 100% veg, made with love. Available on Amazon, Flipkart and Meesho. Shop now.",
  },
];

export const Flyer = () => {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (stopped || hovering || reducedMotion || banners.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % banners.length), 6000);
    return () => window.clearInterval(timer);
  }, [stopped, hovering, reducedMotion]);

  return (
    <section aria-roledescription="carousel" aria-label="Bon Appetit pasta" className="bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 md:pt-8 pb-6 md:pb-8">
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem] md:rounded-[2.5rem] bg-gradient-to-b from-[#feeac1] to-[#fee5b6]"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          {banners.map((b, i) => (
            <Link
              key={b.src}
              to={SHOP_LINK}
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
              className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              } ${imageFocus}`}
            >
              <img
                src={b.src}
                alt={b.alt}
                width={b.w}
                height={b.h}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </Link>
          ))}
        </div>

        {banners.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-1">
            {banners.map((b, i) => (
              <button
                key={b.src}
                type="button"
                aria-label={`Show banner ${i + 1} of ${banners.length}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`p-2 rounded-full ${focusRing}`}
              >
                <span
                  className={`block h-2.5 rounded-full motion-safe:transition-all ${
                    i === index ? "w-8 bg-orange-600" : "w-2.5 bg-stone-300 hover:bg-stone-400"
                  }`}
                />
              </button>
            ))}
            {!reducedMotion && (
              <button
                type="button"
                aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setStopped((s) => !s)}
                className={`ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 hover:border-orange-600 hover:text-orange-700 ${focusRing}`}
              >
                {stopped ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

/* ── Designed sections with dense text: the picture from tablet width up, real text on phones (where the picture's words would be too small to read) ── */
const ribbonItems = ["Real flavours", "Ready in 5 minutes", "Made in Hyderabad", "Handmade daily", "No preservatives"];

const Ribbon = () => (
  <div className="bg-orange-600 overflow-hidden py-3" aria-hidden="true">
    <div className="marquee-track">
      {[0, 1].map((copy) => (
        <span key={copy} className="flex shrink-0">
          {ribbonItems.concat(ribbonItems).map((r, i) => (
            <span key={i} className="px-4 text-xs font-semibold uppercase tracking-[0.18em] text-white whitespace-nowrap">
              • {r}
            </span>
          ))}
        </span>
      ))}
    </div>
  </div>
);

const handmadeCopy = {
  short: {
    src: "/designs/what-is-handmade-pasta-short.webp",
    paragraphs: [
      "Handmade pasta is pasta made from scratch using simple ingredients rather than mass-produced in factories. Made with semolina flour (Chiroti Rava), it contains no maida, artificial colours or added flavours.",
      "Unlike regular packaged pasta, it is prepared by hand, giving it a fresh, homemade quality. It cooks in less than 5 minutes.",
    ],
    closing: "Bon Appétit's handmade pasta is freshly prepared in small batches.",
  },
  long: {
    src: "/designs/what-is-handmade-pasta.webp",
    paragraphs: [
      "Not all pasta is made the same way. Handmade pasta begins with just two simple ingredients: semolina (Chiroti Rava) and water.",
      "It is carefully kneaded, shaped and dried in small batches, with patience and attention to detail. No maida, artificial colours or added flavours, just simple ingredients and the art of making pasta from scratch.",
      "The result? Pasta with a naturally distinctive bite and a texture that absorbs sauces beautifully, making every meal more enjoyable.",
    ],
    closing: "And the best part? It cooks in just 5 minutes!",
  },
};

/** "What is handmade pasta?" The short version links to our story; the long one sits on the About page. */
export const HandmadePasta = ({ version = "short" }: { version?: "short" | "long" }) => {
  const copy = handmadeCopy[version];
  const alt = `What is handmade pasta? ${copy.paragraphs.join(" ")} ${copy.closing}`;
  const picture = (
    <img src={copy.src} alt={alt} width={1672} height={941} loading="lazy" decoding="async" className="block w-full h-auto" />
  );
  return (
    <section aria-label="What is handmade pasta?" className="px-4 md:px-14 xl:px-20 pt-16 md:pt-24">
      <div className="max-w-6xl mx-auto">
        <div className="hidden md:block overflow-hidden rounded-[2.5rem]">
          {version === "short" ? (
            <Link to="/about" className={`block ${imageFocus}`}>
              {picture}
            </Link>
          ) : (
            picture
          )}
        </div>

        <div className="md:hidden overflow-hidden rounded-2xl bg-orange-100">
          <div className="px-6 pt-9 pb-8">
            <h2 className="text-[2rem] font-semibold leading-[1.05] text-[#8a1c0c]" style={{ fontFamily: "var(--font-display)" }}>
              What is handmade pasta?
            </h2>
            {copy.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-stone-800 leading-relaxed">
                {p}
              </p>
            ))}
            <p className="mt-4 font-semibold text-[#8a1c0c]">{copy.closing}</p>
            {version === "short" && (
              <Link to="/about" className={`group mt-6 inline-flex items-center gap-2 font-semibold text-[#8a1c0c] ${focusRing}`}>
                Read our story
                <ArrowRight className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
          <Ribbon />
        </div>
      </div>
    </section>
  );
};

const nutrition = [
  ["Calories", "281"],
  ["Protein", "12.88"],
  ["Fat", "3.79"],
  ["Sodium", "37.2"],
  ["Total carbohydrates", "51.3"],
];
const flavours = ["Artisanal", "Beetroot", "Spinach"];

/** Nutrition per serving: the designer's table as a picture, and as a real table on phones. */
export const NutritionFacts = ({ variant = "serving" }: { variant?: "serving" | "stacks" }) => {
  const title = variant === "serving" ? "Inside every serving" : "How pasta stacks up";
  const src = variant === "serving" ? "/designs/nutrition-inside-every-serving.webp" : "/designs/nutrition-how-pasta-stacks-up.webp";
  const alt = `${title}. Artisanal, beetroot and spinach pasta are the same: ${nutrition.map(([k, v]) => `${k.toLowerCase()} ${v}`).join(", ")}.`;
  return (
    <section aria-label={title} className="px-4 md:px-14 xl:px-20 pt-16 md:pt-24">
      <div className="max-w-6xl mx-auto">
        <img
          src={src}
          alt={alt}
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="hidden md:block w-full h-auto rounded-[2.5rem]"
        />
        <div className="md:hidden rounded-2xl bg-[#fbecc9] px-4 pt-8 pb-5">
          <h2 className={`px-2 text-[2rem] text-[#4a5a1c] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
            {title}
          </h2>
          <table className="mt-6 w-full table-fixed overflow-hidden rounded-xl text-sm">
            <thead>
              <tr className="bg-orange-500 text-white">
                <th scope="col" className="w-[34%] px-2 py-2.5 text-left font-semibold">
                  <span className="sr-only">Nutrient</span>
                </th>
                {flavours.map((f) => (
                  <th key={f} scope="col" className="px-1 py-2.5 text-center font-semibold">
                    {f}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nutrition.map(([k, v]) => (
                <tr key={k} className="border-t border-orange-200">
                  <th scope="row" className="bg-orange-300/70 px-2 py-2.5 text-left font-semibold text-stone-800">
                    {k}
                  </th>
                  {flavours.map((f) => (
                    <td key={f} className="bg-white/70 px-1 py-2.5 text-center font-semibold tabular-nums text-stone-800">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/** A full-width banner that links to our pasta packs. */
export const ShopBanner = ({ src, alt }: { src: string; alt: string }) => (
  <Link to={SHOP_LINK} className={`block overflow-hidden rounded-[1.25rem] md:rounded-[2.5rem] ${imageFocus}`}>
    <img src={src} alt={alt} width={1672} height={941} loading="lazy" decoding="async" className="block w-full h-auto" />
  </Link>
);

/* ── Small product showcase ── */
const showcase = [
  { name: "Pasta", image: "/freshpasta.webp" },
  { name: "Brownies", image: "/dessertplatter.webp" },
  { name: "Combos", image: "/cooked.webp" },
];

export const ProductShowcase = () => (
  <section aria-labelledby="showcase-title" className="px-6 md:px-14 xl:px-20 pt-20 md:pt-28">
    <div className="max-w-4xl mx-auto">
      <div className="flex items-end justify-between gap-4">
        <h2 id="showcase-title" className={`text-[2.2rem] md:text-[3rem] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
          Fresh from our kitchen.
        </h2>
        <Link to="/cafe" className={`${pill} !px-6 !py-3 shrink-0 ${focusRing}`}>
          Order now
          <ArrowRight className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <ul className="mt-8 grid grid-cols-3 gap-3 md:gap-6">
        {showcase.map((s) => (
          <li key={s.name} className="min-w-0">
            <Link
              to="/cafe"
              className={`group block rounded-3xl border border-stone-200 bg-white p-2.5 md:p-4 transition-colors hover:border-orange-600 ${focusRing}`}
            >
              <span className="block aspect-square overflow-hidden rounded-2xl">
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain scale-[1.25] motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.32]"
                />
              </span>
              <span
                className="mt-2 block text-center text-lg md:text-2xl font-semibold text-stone-900 group-hover:text-orange-700"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Our best moments ──
 * Add a photo to public/moments/ and a line here; one photo shows as a wide feature, two or more as a grid. */
const moments: { src: string; alt: string; caption: string; pos?: string }[] = [
  {
    src: "/moments/with-cm-revanth-reddy.webp",
    alt: "Telangana Chief Minister Revanth Reddy visiting the Bon Appetit stall, where our founder shows our handmade pasta",
    caption: "Showing our handmade pasta to Telangana Chief Minister Revanth Reddy.",
    pos: "50% 40%",
  },
  {
    src: "/moments/school-event-catering.webp",
    alt: "Guests helping themselves to Bon Appetit snacks at a school event we catered",
    caption: "Catering the Dibber school event.",
    pos: "50% 55%",
  },
  {
    src: "/moments/team-delivery.webp",
    alt: "Three members of the Bon Appetit team in branded caps, holding an order bag",
    caption: "Our team, out on a delivery.",
    pos: "50% 30%",
  },
];

export const BestMoments = () => (
  <section aria-labelledby="moments-title" className="px-6 md:px-14 xl:px-20 pt-24 md:pt-28">
    <div className="max-w-6xl mx-auto">
      <h2 id="moments-title" className={`text-[2.2rem] md:text-[3rem] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
        Our best <span className="text-orange-600">moments.</span>
      </h2>
      {moments.length === 1 ? (
        <figure className="mt-8 grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem] bg-orange-50">
          <img
            src={moments[0].src}
            alt={moments[0].alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: moments[0].pos }}
            className="w-full h-full aspect-[4/3] md:aspect-auto md:min-h-[22rem] object-cover"
          />
          <figcaption className="flex items-center p-6 md:p-12">
            <p className="text-2xl md:text-[2rem] font-semibold leading-snug text-stone-900" style={{ fontFamily: "var(--font-display)" }}>
              {moments[0].caption}
            </p>
          </figcaption>
        </figure>
      ) : (
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {moments.map((m) => (
            <li key={m.src} className="min-w-0">
              <figure>
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: m.pos }}
                  className="w-full aspect-[4/3] rounded-3xl object-cover"
                />
                <figcaption className="mt-3 text-stone-700">{m.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </div>
  </section>
);

/* ── Photo collage: three photos from the client's shoot, tilted and overlapping. ── */
export const collagePhotos = [
  { src: "/about/fresh-pasta-plate.jpg", alt: "Two nests of fresh tagliatelle on a blue plate beside pasta dough and vegetables", pos: "50% 68%" },
  { src: "/about/farfalle.jpg", alt: "Handmade farfalle laid out on a board", pos: "50% 62%" },
  { src: "/about/tagliatelle.jpg", alt: "Fresh tagliatelle dusted with flour", pos: "50% 50%" },
];

export const PhotoCollage = () => (
  <div className="relative min-w-0 aspect-[5/4]">
    <figure className="absolute left-0 top-0 w-[58%] aspect-[4/5] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl -rotate-[3deg]">
      <img src={collagePhotos[0].src} alt={collagePhotos[0].alt} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: collagePhotos[0].pos }} />
    </figure>
    <figure className="absolute right-0 top-[6%] w-[46%] aspect-square overflow-hidden rounded-3xl border-[6px] border-white shadow-xl rotate-[4deg]">
      <img src={collagePhotos[1].src} alt={collagePhotos[1].alt} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: collagePhotos[1].pos }} />
    </figure>
    <figure className="absolute right-[10%] bottom-0 w-[40%] aspect-[4/5] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl -rotate-[2deg]">
      <img src={collagePhotos[2].src} alt={collagePhotos[2].alt} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: collagePhotos[2].pos }} />
    </figure>
  </div>
);

/* ── About teaser: the collage and our journey ── */
export const JourneyTeaser = () => (
  <section aria-labelledby="journey-title" className="px-6 md:px-14 xl:px-20 pt-24 md:pt-28">
    <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-10 md:gap-14 items-center">
      <PhotoCollage />
      <div className="min-w-0">
        <h2 id="journey-title" className={`text-[2.2rem] md:text-[3rem] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
          Our journey.
        </h2>
        <p className="mt-5 text-stone-600 text-base md:text-lg leading-relaxed max-w-lg">
          We started from scratch in 2020. Today Bon Appetit makes fresh and dry pasta by hand, runs pasta workshops and
          delivers across India.
        </p>
        <Link to="/about" className={`${pill} mt-8 ${focusRing}`}>
          Know more about us
          <ArrowRight className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  </section>
);

/* ── Our pasta: the three packs, each with a size picker and Add to Cart ── */
const packs = [
  { id: "plain", name: "Artisanal (plain)", src: "/pack-plain.webp", alt: "Artisanal plain pasta in a kraft pouch with a window", swatch: "var(--flavour-plain)" },
  { id: "spinach", name: "Spinach", src: "/pack-spinach.webp", alt: "Spinach pasta in a kraft pouch with a window", swatch: "var(--flavour-spinach)" },
  { id: "beetroot", name: "Beetroot", src: "/pack-beetroot.webp", alt: "Beetroot pasta in a kraft pouch with a window", swatch: "var(--flavour-beetroot)" },
];

export const PastaPacks = () => (
  <section aria-labelledby="packs-title" className="px-6 md:px-14 xl:px-20 pt-24 md:pt-28">
    <div className="max-w-6xl mx-auto">
      <h2 id="packs-title" className={`text-[2.2rem] md:text-[3rem] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
        Our pasta.
      </h2>
      <p className="mt-3 text-lg text-stone-600">Plain, spinach and beetroot, in kraft pouches with a window.</p>
      <ul className="mt-10 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-6 md:gap-8">
        {packs.map((p) => (
          <li key={p.id} className="min-w-0">
            <figure>
              <div className="aspect-square overflow-hidden rounded-3xl bg-stone-200">
                <img src={p.src} alt={p.alt} width={1000} height={1000} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <figcaption className="mt-3 flex items-center gap-2.5 px-1 text-base font-semibold text-stone-900">
                <span aria-hidden="true" className="w-3 h-3 rounded-full ring-1 ring-stone-900/10" style={{ background: p.swatch }} />
                {p.name}
              </figcaption>
              <PackOrder id={p.id} name={p.name} image={p.src} />
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Available on ──
 * Shops: the designer's logo strip with clickable areas over each logo.
 * Cooked food: a matching strip with the Zomato and Swiggy wordmarks; links come from Admin → Cafe. */
const socials = [
  { name: "Instagram", href: "https://www.instagram.com/bonappetitcafe_hyd", icon: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/bonappetitcafe", icon: Facebook },
];

/* Where each logo sits in the designer's strip (percent of its width). */
const stores = [
  { id: "amazon", name: "Amazon", left: "4%", width: "26%" },
  { id: "flipkart", name: "Flipkart", left: "35%", width: "30%" },
  { id: "meesho", name: "Meesho", left: "71%", width: "26%" },
];
const storeHome: Record<string, string> = {
  amazon: "https://www.amazon.in",
  flipkart: "https://www.flipkart.com",
  meesho: "https://www.meesho.com",
};

const foodApps = [
  { id: "zomato", name: "Zomato", home: "https://www.zomato.com" },
  { id: "swiggy", name: "Swiggy", home: "https://www.swiggy.com" },
] as const;

/* Wordmarks drawn in each brand's colour, sized to sit like the logos in the shop strip. */
const FoodAppMark = ({ id }: { id: (typeof foodApps)[number]["id"] }) =>
  id === "zomato" ? (
    <span className="text-[1.55rem] sm:text-[2.6rem] md:text-[4.2rem] font-black italic lowercase tracking-tight leading-none text-[#E23744]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      zomato
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 md:gap-3 text-[#FC8019]">
      <svg viewBox="0 0 24 32" aria-hidden="true" className="h-6 sm:h-10 md:h-16 w-auto fill-current">
        <path d="M12 0C5.4 0 0 5.2 0 11.7c0 7.9 9.6 18.4 10.6 19.5.8.9 2 .9 2.8 0C14.4 30.1 24 19.6 24 11.7 24 5.2 18.6 0 12 0Zm0 16.4a4.9 4.9 0 1 1 0-9.8 4.9 4.9 0 0 1 0 9.8Z" />
      </svg>
      <span className="text-[1.5rem] sm:text-[2.5rem] md:text-[4rem] font-extrabold tracking-tight leading-none" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        Swiggy
      </span>
    </span>
  );

export const AvailableOn = () => {
  const { get } = useSiteSettings();

  return (
    <section aria-labelledby="available-title" className="px-4 md:px-14 xl:px-20 pt-24 md:pt-28">
      <div className="max-w-6xl mx-auto">
        <h2 id="available-title" className={`px-2 md:px-0 text-[2.2rem] md:text-[3rem] ${heading}`} style={{ fontFamily: "var(--font-display)" }}>
          Available on.
        </h2>
        <div className="relative mt-8 overflow-hidden rounded-[1.25rem] md:rounded-[2rem]">
          <img src="/designs/available-on.webp" alt="" width={2000} height={750} loading="lazy" decoding="async" className="block w-full h-auto" />
          {stores.map((s) => (
            <a
              key={s.id}
              href={get(`cafe.${s.id}_url`) || storeHome[s.id]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buy on ${s.name}`}
              style={{ left: s.left, width: s.width }}
              className={`absolute inset-y-[18%] rounded-2xl hover:bg-orange-600/10 ${imageFocus}`}
            />
          ))}
        </div>

        <h3 className="mt-10 md:mt-12 px-2 md:px-0 text-lg md:text-xl font-semibold text-stone-900">Order our cooked food on</h3>
        <ul className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center rounded-[1.25rem] md:rounded-[2rem] bg-[#fdeac1] px-2 md:px-10 py-8 md:py-14">
          {foodApps.map((a, i) => (
            <li key={a.id} className={`min-w-0 flex justify-center ${i === 1 ? "col-start-3" : ""}`}>
              <a
                href={get(`cafe.${a.id}_url`) || a.home}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on ${a.name}`}
                className={`flex items-center justify-center rounded-2xl px-2 md:px-8 py-3 md:py-4 motion-safe:transition-colors hover:bg-orange-600/10 ${imageFocus}`}
              >
                <FoodAppMark id={a.id} />
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="col-start-2 row-start-1 h-12 md:h-24 w-[3px] mx-1 md:mx-0 rounded-full bg-[#aa5a13]" />
        </ul>

        <div className="mt-10 px-2 md:px-0 flex items-center gap-4">
          <p className="text-stone-600">Follow us</p>
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-colors hover:border-orange-600 hover:bg-orange-600 hover:text-white ${focusRing}`}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ── Careers call-out ── */
export const CareersCallout = () => (
  <section aria-labelledby="careers-title" className="px-6 md:px-14 xl:px-20 pt-24 md:pt-28">
    <div className="max-w-6xl mx-auto rounded-[2rem] md:rounded-[3rem] bg-orange-100 px-6 py-14 md:px-16 md:py-20 text-center">
      <h2
        id="careers-title"
        className="mx-auto max-w-2xl text-[2.2rem] md:text-[3.2rem] font-semibold leading-[1.05] text-orange-900 [overflow-wrap:break-word]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Explore careers with us.
      </h2>
      <Link to="/careers" className={`${pill} mt-8 ${focusRing}`}>
        See open roles
        <ArrowRight className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  </section>
);
