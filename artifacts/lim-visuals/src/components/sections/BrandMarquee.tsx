import "./BrandMarquee.css";

const rows = [
  [
    { name: "Prefix", file: "prefix", style: "prefix", width: 2048, height: 1024 },
    { name: "Healthy Metal", file: "healthy-metal", style: "metal", width: 911, height: 146 },
    { name: "Cosmody", file: "cosmody", style: "cosmody", width: 964, height: 326 },
    { name: "Hydra Funding", file: "hydra-funding", style: "hydra", width: 642, height: 311 },
  ],
  [
    { name: "Served", file: "served", style: "served", width: 560, height: 189 },
    { name: "DS Luxury", file: "ds-luxury", style: "luxury", width: 1500, height: 214 },
    { name: "DayTraders", file: "daytraders", style: "daytraders", width: 2048, height: 526 },
  ],
] as const;

export function BrandMarquee() {
  return (
    <section className="brand-marquee" aria-labelledby="brand-marquee-heading">
      <h2 id="brand-marquee-heading">Selected brands I've worked with</h2>
      <div className="brand-marquee__window" tabIndex={0} aria-label="Selected brands, moving left">
        {rows.map((row, index) => (
          <div className={`brand-marquee__row brand-marquee__row--${index + 1}`} key={index}>
            <div className="brand-marquee__track">
              {[false, true].map((duplicate) => (
                <ul className="brand-marquee__group" aria-hidden={duplicate || undefined} key={String(duplicate)}>
                  {row.map((brand) => (
                    <li className={`brand-marquee__logo brand-marquee__logo--${brand.style}`} key={brand.file}>
                      <img
                        src={`${import.meta.env.BASE_URL}brand-logos/${brand.file}.png`}
                        alt={duplicate ? "" : brand.name}
                        width={brand.width}
                        height={brand.height}
                        decoding="async"
                        draggable={false}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
