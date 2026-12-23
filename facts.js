// The business facts — Handbook §26.
//
// EVERY business fact about the product lives here and nowhere else: the denomination, the formats,
// the figures from the technical sheet, the registries. The markup, the structured data and the
// machine-readable summaries are DERIVED from it, and so is every sales channel the product is
// published to (the site, MercadoLibre, future stores). Change a fact here, bring its derivations in
// line in the same commit.
//
// This is the single source of truth the §26 control-placement and the adoption baseline call
// `facts.js`. It is distinct from `config.js`: config holds EXTERNAL IDENTIFIERS (URLs, numbers,
// container ids); this holds BUSINESS FACTS. A store or listing URL is an external identifier and
// belongs in config.js, not here — this file says WHAT the product is, config says WHERE it is sold.
//
// ---------------------------------------------------------------------------------------------
// ADOPTION NOTE. Like config.js, this module is written during adoption to DECLARE the facts the
// site already states. No document loads it yet: `index.html` and `flyer-b2b.html` still carry these
// values as literals (DEBT-01). So until that debt is paid, this file is the DECLARATION and the
// markup is the SERVED copy — they must match, and a change here is not yet reflected automatically.
// Its second job starts now: it is the catalog the marketplace publishers read, so a format added
// here is a format every channel can offer without re-describing the product.
// ---------------------------------------------------------------------------------------------

(function (root) {
  const FACTS = {
    brand: "Picor",

    // -------------------------------------------------------------------- the product
    product: {
      // The name used for the brand/product. The label denomination is what the package legally
      // reads; the gastronomic name is how the market searches for it.
      name: "Gochugaru Premium Picor",
      denomination: "Ají picante molido", // consumer-facing label denomination
      gastronomicName: "Gochugaru", // Korean red chili flake — how buyers search

      shortDescription:
        "Ají coreano (gochugaru) de semilla híbrida coreana certificada, cultivado en el Valle de " +
        "Lerma, Salta. Molido artesanal, 100% natural, sin cabo ni aditivos. Envasado en atmósfera " +
        "de nitrógeno para preservar color, aroma y frescura.",

      glutenFree: true, // SIN TACC
      certifications: ["SIN TACC"],

      origin: {
        seed: "Semilla híbrida coreana certificada",
        grownIn: "Valle de Lerma, Salta, Argentina",
        madeIn: "Industria Argentina",
      },

      // Figures from the technical sheet (Ficha Técnica Picor, 2025). These are the attributes a
      // marketplace listing and the structured data both quote.
      spec: {
        color: "75 ASTA", // rojizo oscuro
        pungencyScoville: [8000, 11000],
        seedContentPct: 5, // se extrae el 95%
        packaging: "Atmósfera controlada de nitrógeno (N₂)",
        storage: "Lugar fresco, seco y protegido de la luz",
        qualityCertification: "CONICET – UNSa (Salta): pureza, color, pungencia",
      },

      // Registries and the parties behind the product — the small print a listing has to carry.
      registry: {
        rnpa: "17-004393",
        rnpaExpires: "2029-12-10",
        rne: "17-002028",
        sifega: "17-007-06",
        manufacturer: "Molino Cerrillos S.R.L. — Salta, Argentina",
        holder: "Producciones Agrícolas Asociadas S.A.",
      },

      uses: ["Kimchi", "Tteokbokki", "Kimchi Jjigae", "Gochujang casero"],
    },

    // -------------------------------------------------------------------- the formats
    // The three net-weight formats offered. `key` is the stable identifier a channel references
    // (and the key under `config.stores.<channel>` that holds its listing URL); `grams` drives
    // everything derived. `audiences` records who each format is positioned for on the site.
    formats: [
      { key: "g400", grams: 400, label: "400 g", available: true, audiences: ["hogar", "gastronomia"] },
      { key: "g750", grams: 750, label: "750 g", available: true, audiences: ["hogar", "gastronomia"] },
      { key: "kg1", grams: 1000, label: "1 kg", available: true, audiences: ["gastronomia", "hogar"] },
    ],
  };

  root.SITE_FACTS = FACTS;
})(typeof globalThis !== "undefined" ? globalThis : this);
