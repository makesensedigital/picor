// The configuration module — Handbook §26.
//
// EVERY external identifier this site uses lives here and nowhere else: the messaging number, the
// canonical domain, container ids, form ids, scheduling URLs, the contact mailbox, the asset version.
// `scripts/check-config.mjs` fails the gate on a literal for any of them found anywhere else.
//
// NOTHING HERE IS A SECRET. Everything in this file is delivered to the visitor's browser and is
// readable there. These are PUBLIC IDENTIFIERS, protected at the provider by restricting them to
// this site's origin. An identifier that cannot be restricted that way does not belong in a static
// site at all (§26; §4 is sharpened here, not relaxed).
//
// ---------------------------------------------------------------------------------------------
// ADOPTION NOTE — READ BEFORE ASSUMING THIS FILE IS IN FORCE.
//
// This site predates the standard. This module was written during adoption to DECLARE the
// identifiers the site already uses, so the gate has something to measure against. No document
// loads it yet: `index.html` and `flyer-b2b.html` still carry these values as literals, which is
// exactly what `check-config` counts and what the ratchet baseline carries.
//
// So until DEBT-01 is paid, this file is the DECLARATION and the markup is the SOURCE OF TRUTH.
// That is a duplication, it is recorded as such, and it is the state adoption starts from rather
// than the state it ends in. Changing a number here changes nothing that is served.
// ---------------------------------------------------------------------------------------------

(function (root) {
  const CONFIG = {
    // -------------------------------------------------------------------- identity
    // The canonical origin, with protocol and no trailing slash.
    canonicalOrigin: "https://picor.com.ar",

    // -------------------------------------------------------------------- contact
    // Messaging number in international format, digits only — no +, no spaces, no dashes.
    messagingNumber: "5491134300029",
    contactMailbox: "info@picor.com.ar",

    // One template per conversion control, keyed by the control's analytics label, so the visible
    // control, the event it emits and the text it composes cannot drift apart. The composed text is
    // the ENTIRE context the business receives (§26).
    //
    // Four of the six messaging controls in `index.html` compose NO text today — they open an empty
    // conversation. The templates below are therefore the intended state, not the current one; see
    // DEBT-02. The two that do compose text are built in the page's inline script.
    messages: {
      hero_restaurante:
        "Hola Picor — soy de un restaurante y quiero conocer el gochugaru.",
      whatsapp_contacto: "Hola Picor — quiero hacerles una consulta.",
      whatsapp_footer: "Hola Picor — quiero ponerme en contacto.",
      sticky_whatsapp: "Hola Picor — quiero conocer el producto.",
      floating_whatsapp: "Hola Picor — quiero hacerles una consulta.",
    },

    // -------------------------------------------------------------------- measurement
    // The live container. Declared here; `analytics-config.js` still holds the literal the browser
    // actually reads (DEBT-01).
    tagContainerId: "GTM-W92XXRSR",

    // A CONTAINER IS NOT A MEASUREMENT. The container delivers events; something else has to
    // receive them, and nothing in this repository can see whether anything does. A container
    // wired to no destination passes every check here and records nothing — the exact failure the
    // launch condition exists to prevent, arriving by the one path a check cannot watch.
    //
    // So name the destination, and set `eventsObserved` only once an event has been SEEN arriving
    // there in that tool's live view. It is the same kind of attestation as
    // `receiver.originRestricted` below: a fact somebody checked, recorded where the gate can read
    // it (§26).
    //
    // LEFT EMPTY ON PURPOSE, and the empty value is the point. There is no destination: the
    // container `GTM-W92XXRSR` is live and has been since April, and no property is connected to
    // it — `brief.md` records the container as "Unknown — not verified" and the receiving property
    // as "Unknown" (irreversible #1). A prose value such as "none wired yet" would satisfy this
    // check, because it only tests for a non-empty string, and the gate would then say nothing
    // about a site that measures nothing. The explanation belongs in this comment; the empty value
    // belongs in the field, so the finding is raised on every run until a property is named.
    measurementDestination: "",
    eventsObserved: false,

    // -------------------------------------------------------------------- discoverability
    // INDEXABLE IS NOT INDEXED. Everything the gate checks is here — one h1, ordered headings,
    // conversion text in the served markup — and none of it says the site was ever found. That
    // evidence lives in a verified search property, which is also the only place a page that was
    // published and then deleted can be requested out of the index.
    //
    // `indexed: true` requires the property to exist BEFORE publication. Coverage history starts at
    // verification and, like measurement, cannot be reconstructed backwards.
    //
    // `indexed: false` is a legitimate answer — a page reached only from a paid link or a printed
    // code. It is a DECISION with an owner and a reason, and `build-derived.mjs` writes it into
    // robots.txt rather than leaving it here as a comment: an unregistered site and a deliberately
    // unlisted one are indistinguishable from inside this repository, which is the whole reason
    // this block exists (§26).
    //
    // ADOPTION NOTE. `indexed: true` matches what this site actually serves — `robots.txt` says
    // `Allow: /` and `sitemap.xml` lists two URLs. What does NOT exist is the verified property, so
    // the three fields that depend on one are left empty and their findings are carried. That is
    // the honest shape of "meant to be found, never registered": the intent is declared, and the
    // gate keeps saying what is missing until somebody verifies the property.
    discoverability: {
      indexed: true,
      reason:
        "the public site should be findable by the brand name and by product terms. It is not the " +
        "main path today — brief.md records the traffic as arriving through Instagram's in-app " +
        "browser and through links pasted into messaging — so search is additional reach rather " +
        "than the channel the business runs on",
      searchProperty: "",
      verifiedBy: "",
      owner: "Juan Torresel",
      // True once the sitemap has been submitted in that property — the submission, not the file
      // being generated. Verifying the property is a domain operation, so it is a human's to do
      // (§22); what belongs here is the record that it was done.
      sitemapSubmitted: false,
    },

    // -------------------------------------------------------------------- consent
    // §26 requires the jurisdiction, the owner, the date and — the load-bearing half — THE
    // CONDITION THAT WOULD CHANGE THE ANSWER.
    //
    // NOT DECIDED. The site has shipped for four months with the tag container loading
    // unconditionally and no privacy statement, which is a decision taken by default rather than
    // one taken. Recorded as OPEN-01 with the default that holds while it is open.
    //
    // NOTE THE ARCHITECTURAL LIMIT, which is not a setting: a static site CANNOT produce auditable
    // PROOF of consent. The record lives in the visitor's browser — that is state, not evidence.
    consent: {
      mode: "notice-only",
      jurisdiction: "Argentina — Ley 25.326. Not confirmed by anyone; see OPEN-01",
      decidedBy: null,
      decidedOn: null,
      revisitWhen:
        "the site advertises or sells into the EU or another jurisdiction requiring prior consent, " +
        "special-category data is collected, or profiling for advertising is introduced",
      privacyUrl: null, // no privacy statement exists — FIX-02
    },

    // -------------------------------------------------------------------- conversion receiver
    // Where a submitted form is PERSISTED. §26: every conversion path terminates in a system the
    // business controls, and the record is written BEFORE any handoff to an external channel.
    //
    // `null` here is NOT the benign case. This site presents a form, and that form persists
    // nothing: it composes a WhatsApp message, calls `window.open`, and shows a success state
    // whether or not the window opened. See FIX-03 and OPEN-02.
    receiver: {
      endpoint: null,
      owner: null,
      originRestricted: false,
    },

    // -------------------------------------------------------------------- third parties
    // Every origin this page is ALLOWED to contact on FIRST RENDER, before any interaction.
    //
    // This list is the DECLARED state, and it is deliberately not the current one. The two font
    // origins are contacted on first render today; they are listed as debt (DEBT-03) rather than
    // allowlisted, because self-hosting the typefaces removes them outright and is faster. Adding
    // them here would convert a finding into a decision nobody took.
    allowedOriginsOnFirstRender: ["https://www.googletagmanager.com"],

    // -------------------------------------------------------------------- assets
    // No build means no content-addressed filenames, so cache invalidation is manual. Bump this on
    // any change to a style, script or image; `?v=` is appended from here and nowhere else.
    //
    // Nothing in the markup carries `?v=` today, so there is no cache invalidation at all: a
    // returning visitor gets whatever the edge held. Starts at 1 so the first wiring bumps it.
    assetVersion: 1,

    // -------------------------------------------------------------------- stores / channels
    // Where the product is sold online. These are PUBLIC provider URLs, so by §26 they live here,
    // not loose in the markup. Each key matches a format key in facts.js. LEFT EMPTY until the
    // listing exists: the markup links to a store ONLY when its URL is set, so there is never a
    // dead "comprá online" button.
    //
    // MercadoLibre: the 1 kg listing is already published; 400 g and 750 g are pending (see the
    // MercadoLibre handbook). Fill each with the PUBLIC listing URL
    // (https://articulo.mercadolibre.com.ar/MLA-…).
    stores: {
      mercadolibre: {
        g400: "https://articulo.mercadolibre.com.ar/MLA-4338108368-picor-aji-coreano-premium-en-polvo-gochugaru-400g-_JM",
        g750: "https://articulo.mercadolibre.com.ar/MLA-4338108370-picor-aji-coreano-premium-en-polvo-gochugaru-750g-_JM",
        kg1: "https://articulo.mercadolibre.com.ar/MLA-1763417743-picor-aji-coreano-premium-en-polvo-gochugaru-1kg-_JM",
      },
    },
  };

  root.SITE_CONFIG = CONFIG;
})(typeof globalThis !== "undefined" ? globalThis : this);
