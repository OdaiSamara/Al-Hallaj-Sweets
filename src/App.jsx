import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Cake,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Image as ImageIcon,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { categories, contact, copy, products } from "./data.js";

const navigationSections = ["top", "about", "products", "gallery", "contact"];
const featureIcons = [Cake, Sparkles, Heart, Gift];

function getWhatsAppUrl(message) {
  const number = contact.whatsappNumber.replace(/\D/g, "");
  if (number.length < 8) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function SectionHeading({ eyebrow, title, description, dark = false, trailing }) {
  return (
    <div className={`mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between ${dark ? "text-center md:justify-center" : ""}`}>
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-[#94733a]">{eyebrow}</p>
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">{title}</h2>
        {description && <p className="mt-3 max-w-2xl leading-7 text-muted">{description}</p>}
      </div>
      {trailing}
    </div>
  );
}

function SiteHeader({ language, t, activeSection, onToggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = navigationSections.map((section, index) => ({
    section,
    label: t.nav[index],
  }));

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-cream shadow-lg shadow-black/10 backdrop-blur-md">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="me-auto flex shrink-0 items-center gap-3" aria-label={t.brand} onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}assets/logo.jpg`}
            alt=""
            width="44"
            height="44"
            className="size-10 rounded-full border border-gold/60 object-cover sm:size-11"
          />
          <span className="font-bold text-gold-light">{t.brand}</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label={t.navLabel}>
          {links.map(({ section, label }) => (
            <a
              key={section}
              href={`#${section}`}
              aria-current={activeSection === section ? "location" : undefined}
              className="text-sm font-medium text-cream/75 transition-colors hover:text-gold-light aria-[current=location]:text-gold-light"
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          className="min-h-10 rounded border border-gold/55 px-3 text-xs font-bold tracking-widest text-gold-light transition hover:bg-gold hover:text-ink focus-visible:outline-offset-2"
        >
          {language === "ar" ? "EN" : "AR"}
        </button>

        <button
          type="button"
          className="grid size-10 place-items-center rounded border border-white/20 text-cream transition hover:border-gold/60 hover:text-gold-light lg:hidden"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-t border-white/10 bg-ink px-5 pb-4 pt-2 shadow-xl lg:hidden`}
        aria-label={t.navLabel}
      >
        {links.map(({ section, label }) => (
          <a
            key={section}
            href={`#${section}`}
            aria-current={activeSection === section ? "location" : undefined}
            className="border-b border-white/5 py-3 text-sm text-cream/85 transition-colors last:border-0 hover:text-gold-light"
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function ProductCard({ product, language, categoryName, t, onOpen, imageUrl }) {
  const name = product.name[language];
  const inquiryUrl = getWhatsAppUrl(
    `${language === "ar" ? "مرحباً، أرغب في الاستفسار عن: " : "Hello, I would like to inquire about: "}${name}`,
  );

  return (
    <article className="group overflow-hidden rounded-sm border border-ink/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        className="block w-full overflow-hidden bg-cream-deep"
        aria-label={name}
        onClick={() => onOpen(product)}
      >
        <img
          src={imageUrl(product.image)}
          alt={name}
          loading="lazy"
          className="aspect-[1.2] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </button>
      <div className="p-4 sm:p-5">
        <p className="mb-1 text-xs font-bold text-[#94733a]">{categoryName}</p>
        <h3 className="text-lg font-semibold leading-snug text-ink">{name}</h3>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-muted">{product.description[language]}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 border border-ink/15 px-3 text-sm font-semibold text-ink transition hover:border-gold hover:bg-cream"
          >
            <ImageIcon size={16} aria-hidden="true" />
            {t.details}
          </button>
          {inquiryUrl && (
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.askAbout}: ${name}`}
              className="inline-flex min-h-10 items-center justify-center gap-2 bg-ink px-3 text-sm font-semibold text-cream transition hover:bg-[#33271b]"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span className="hidden sm:inline">{t.askAbout}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProductDialog({ product, language, t, onClose, imageUrl }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (product && dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [product]);

  if (!product) return null;

  const name = product.name[language];
  const categoryName = t.category[product.category][0];
  const inquiryUrl = getWhatsAppUrl(
    `${language === "ar" ? "مرحباً، أرغب في الاستفسار عن: " : "Hello, I would like to inquire about: "}${name}`,
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      className="dialog-enter m-auto grid max-h-[90dvh] w-[min(900px,calc(100%-24px))] grid-cols-1 overflow-y-auto bg-paper p-0 shadow-2xl md:grid-cols-2"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="relative min-h-56 bg-cream-deep md:min-h-110">
        <img src={imageUrl(product.image)} alt={name} className="h-full max-h-[45dvh] w-full object-cover md:absolute md:inset-0 md:max-h-none" />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={t.close}
          className="absolute inset-e-3 top-3 grid size-10 place-items-center rounded-full bg-paper/95 text-ink shadow transition hover:bg-gold"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="self-center p-6 sm:p-9">
        <p className="mb-2 text-sm font-bold text-[#94733a]">{categoryName}</p>
        <h2 id="product-dialog-title" className="text-3xl font-semibold leading-tight text-ink">{name}</h2>
        <p className="mt-4 leading-8 text-muted">{product.description[language]}</p>
        {inquiryUrl ? (
          <a
            href={inquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-6 font-bold text-ink transition hover:bg-gold-light"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t.askAbout}
          </a>
        ) : (
          <a href="#contact" onClick={() => dialogRef.current?.close()} className="mt-7 inline-flex min-h-12 items-center justify-center bg-gold px-6 font-bold text-ink transition hover:bg-gold-light">
            {t.contactUs}
          </a>
        )}
      </div>
    </dialog>
  );
}

function GalleryDialog({ product, language, t, onClose, imageUrl }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (product && dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [product]);

  if (!product) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={language === "ar" ? "معاينة الصورة" : "Image preview"}
      className="dialog-enter m-auto max-h-[92dvh] max-w-[94vw] overflow-visible bg-transparent p-0"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label={t.close}
        className="absolute -inset-e-3 -top-3 z-10 grid size-10 place-items-center rounded-full bg-paper text-ink shadow transition hover:bg-gold"
      >
        <X size={20} aria-hidden="true" />
      </button>
      <img src={imageUrl(product.image)} alt={product.name[language]} className="max-h-[88dvh] max-w-[92vw] object-contain shadow-2xl" />
    </dialog>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => (localStorage.getItem("lang") === "en" ? "en" : "ar"));
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeSection, setActiveSection] = useState("top");
  const t = copy[language];
  const imageUrl = (image) => `${import.meta.env.BASE_URL}assets/${image}.jpg`;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
    localStorage.setItem("lang", language);
  }, [language, t]);

  useEffect(() => {
    const sections = navigationSections
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(language);
    return products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const searchableText = `${product.name[language]} ${product.description[language]}`
        .toLocaleLowerCase(language);
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [activeCategory, language, query]);

  function toggleLanguage() {
    setLanguage((current) => (current === "ar" ? "en" : "ar"));
  }

  function selectCategory(category) {
    setActiveCategory(category);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const contactLinks = [
    contact.whatsappNumber.replace(/\D/g, "").length >= 8 && {
      label: t.whatsapp,
      href: getWhatsAppUrl(language === "ar" ? "مرحباً، أرغب في الاستفسار عن منتجاتكم" : "Hello, I would like to ask about your products"),
      icon: MessageCircle,
    },
    contact.phone && { label: t.phone, href: `tel:${contact.phone}`, icon: Phone },
    contact.email && { label: t.email, href: `mailto:${contact.email}`, icon: Mail },
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#main"
        className="fixed inset-s-3 top-3 z-50 -translate-y-24 rounded bg-gold-light px-4 py-3 font-semibold text-ink focus:translate-y-0"
      >
        {t.skip}
      </a>
      <SiteHeader
        language={language}
        t={t}
        activeSection={activeSection}
        onToggleLanguage={toggleLanguage}
      />

      <main id="main">
        <section id="top" className="relative isolate grid min-h-[min(760px,calc(100svh-72px))] place-items-center overflow-hidden bg-ink text-center text-white">
          <img
            src={imageUrl(1)}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover object-center"
          />
          <div className="hero-shade absolute inset-0 -z-10" />
          <div className="mx-auto w-full max-w-5xl px-5 py-28 sm:px-8">
            <p className="mb-6 text-xs font-bold uppercase tracking-[.24em] text-gold-light sm:text-sm">{t.heroBrand}</p>
            <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.15] sm:text-6xl md:text-7xl lg:text-8xl">{t.heroTitle}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">{t.heroText}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#products" className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-7 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-gold-light">
                {t.explore}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="inline-flex min-h-12 items-center justify-center border border-white/50 px-7 font-semibold text-white transition hover:bg-white hover:text-ink">
                {t.contactUs}
              </a>
            </div>
          </div>
          <a href="#about" className="absolute bottom-5 inset-s-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-gold/50 text-gold-light transition hover:bg-white/10" aria-label={t.nav[1]}>
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        </section>

        <section id="about" className="bg-paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div className="relative mx-2">
              <div className="absolute -bottom-4 -inset-e-4 -top-4 inset-s-4 border border-gold/60" />
              <img src={imageUrl(5)} alt={t.storyTitle} loading="lazy" className="relative aspect-4/3 w-full object-cover" />
              <span className="absolute bottom-0 inset-s-0 bg-ink/85 px-4 py-3 text-sm text-white">{language === "ar" ? "صُنعت لتُشارك لحظات الفرح" : "Made to share joyful moments"}</span>
            </div>
            <div className="lg:ps-5">
              <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-[#94733a]">{t.storyLabel}</p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.storyTitle}</h2>
              <div className="my-6 h-0.5 w-14 bg-gold" />
              <p className="max-w-xl text-lg leading-9 text-muted">{t.storyText}</p>
              <a href="#categories" className="mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 font-semibold transition-colors hover:text-[#94733a]">
                {t.storyLink}
                {language === "ar" ? <ChevronLeft size={17} aria-hidden="true" /> : <ChevronRight size={17} aria-hidden="true" />}
              </a>
            </div>
          </div>
        </section>

        <section id="categories" className="scroll-mt-20 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow={t.categoriesLabel} title={t.categoriesTitle} description={t.categoriesText} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {categories.map((category) => {
                const [name, description] = t.category[category.id];
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => selectCategory(category.id)}
                    className="group relative isolate min-h-44 overflow-hidden bg-ink text-start text-white sm:min-h-52"
                    aria-label={`${name} — ${language === "ar" ? "عرض المنتجات" : "view products"}`}
                  >
                    <img src={imageUrl(category.image)} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
                    <span className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                      <strong className="block text-lg sm:text-xl">{name}</strong>
                      <span className="mt-1 block text-xs leading-5 text-white/80 sm:text-sm">{description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="products" className="scroll-mt-20 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow={t.productsLabel}
              title={t.productsTitle}
              trailing={
                <label className="relative block w-full md:w-80">
                  <span className="sr-only">{t.search}</span>
                  <Search size={18} aria-hidden="true" className="pointer-events-none absolute inset-s-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={t.search}
                    className="min-h-12 w-full border border-ink/15 bg-paper ps-11 pe-4 text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20"
                  />
                </label>
              }
            />

            <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={t.filterLabel}>
              {[{ id: "all", name: t.all }, ...categories.map(({ id }) => ({ id, name: t.category[id][0] }))].map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition ${
                    activeCategory === category.id
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 bg-transparent text-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="mb-5 flex min-h-6 items-center justify-between gap-3 text-sm text-muted" aria-live="polite">
              <span>{t.resultCount(visibleProducts.length)}</span>
              {(activeCategory !== "all" || query) && (
                <button type="button" className="font-semibold underline decoration-gold underline-offset-4 hover:text-ink" onClick={() => { setActiveCategory("all"); setQuery(""); }}>
                  {t.clearFilters}
                </button>
              )}
            </div>

            {visibleProducts.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    language={language}
                    categoryName={t.category[product.category][0]}
                    t={t}
                    onOpen={setSelectedProduct}
                    imageUrl={imageUrl}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded border border-ink/10 bg-cream/60 px-5 py-14 text-center">
                <Search size={28} aria-hidden="true" className="mx-auto text-gold" />
                <p className="mt-4 text-lg font-semibold">{t.noResults}</p>
                <button type="button" className="mt-3 text-sm font-bold text-[#94733a] underline underline-offset-4" onClick={() => { setActiveCategory("all"); setQuery(""); }}>
                  {t.clearFilters}
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="bg-ink py-20 text-cream sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow={t.whyLabel} title={t.whyTitle} dark />
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {t.features.map(([title, description], index) => {
                const Icon = featureIcons[index];
                return (
                  <article key={title} className="border-t border-gold/45 px-4 py-6 text-center">
                    <span className="mx-auto grid size-14 place-items-center rounded-full border border-gold/45 text-gold-light">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/60">{description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow={t.galleryLabel} title={t.galleryTitle} description={t.galleryText} />
            <div className="grid auto-rows-37.5 grid-cols-2 gap-2 sm:auto-rows-47.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedImage(product)}
                  aria-label={product.name[language]}
                  className={`group relative overflow-hidden bg-cream-deep ${index % 5 === 0 ? "row-span-2" : ""}`}
                >
                  <img
                    src={imageUrl(product.image)}
                    alt={product.name[language]}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/35 group-hover:opacity-100 group-focus-visible:bg-ink/35 group-focus-visible:opacity-100">
                    <ImageIcon size={25} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-20 bg-ink bg-cover bg-center py-20 text-center text-white sm:py-28"
          style={{ backgroundImage: `linear-gradient(rgb(23 19 15 / 92%), rgb(23 19 15 / 94%)), url("${imageUrl(15)}")` }}
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-gold-light">{t.contactLabel}</p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.contactTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-white/70">{t.contactText}</p>
            {contactLinks.length > 0 ? (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {contactLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("https://") ? "_blank" : undefined}
                    rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-6 font-bold text-ink transition hover:bg-gold-light"
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm text-white/55">{t.contactSoon}</p>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-[#100e0b] py-8 text-white/65">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-start">
          <a href="#top" className="flex items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}assets/logo.jpg`} alt="" width="40" height="40" className="size-10 rounded-full border border-gold/50 object-cover" />
            <span className="font-bold text-gold-light">{t.brand}</span>
          </a>
          <p>{t.footerTagline}</p>
          <a href="#top" className="inline-flex items-center gap-2 text-gold-light transition hover:text-white">
            <ArrowUp size={16} aria-hidden="true" />
            {t.backToTop}
          </a>
          <small className="w-full border-t border-white/10 pt-5 md:basis-full">© {new Date().getFullYear()} {t.brand}. {t.copyright}</small>
        </div>
      </footer>

      <ProductDialog
        product={selectedProduct}
        language={language}
        t={t}
        onClose={() => setSelectedProduct(null)}
        imageUrl={imageUrl}
      />
      <GalleryDialog
        product={selectedImage}
        language={language}
        t={t}
        onClose={() => setSelectedImage(null)}
        imageUrl={imageUrl}
      />
    </div>
  );
}
