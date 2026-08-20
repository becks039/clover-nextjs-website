"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  Gift,
  Mail,
  MessageSquare,
  Phone,
  Percent,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
  CreditCard,
} from "lucide-react";

import { useEffect, useState } from "react";

type SiteSettings = {
  siteName?: string;
  tagline?: string;
  phone?: string;
  email?: string;

  hero?: {
    badge?: string;
    title?: string;
    highlight?: string;
    description?: string;
    image?: string;
  };

  benefits?: {
    text?: string;
  }[];

  contactCTA?: {
    badge?: string;
    title?: string;
    description?: string;
    buttonText?: string;
  };

  footer?: {
    description?: string;
    copyright?: string;
  };
};

type ProductSpec = {
  id?: string;
  spec: string;
};

type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  specs: ProductSpec[];
};

const sliderImages = [
  {
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "Smart payments",
    title: "Payments that move with your business.",
    description:
      "Accept secure payments wherever your customers are with a modern, flexible checkout experience.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "Built for speed",
    title: "Fast checkout. Happier customers.",
    description:
      "Give your team simple tools that make every transaction faster and easier.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "Business insights",
    title: "See your business clearly.",
    description:
      "Turn everyday transactions into useful insights that help you make better decisions.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=90",
    eyebrow: "Modern checkout",
    title: "A checkout experience customers love.",
    description:
      "Create a polished payment journey with hardware and tools designed around your business.",
  },
];

const apps = [
  {
    name: "Customer Plus",
    icon: Users,
    color: "from-violet-500 to-indigo-500",
  },
  {
    name: "Promos",
    icon: Percent,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Feedback",
    icon: MessageSquare,
    color: "from-fuchsia-500 to-violet-500",
  },
  {
    name: "Rewards",
    icon: Star,
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "Gift Cards",
    icon: Gift,
    color: "from-emerald-400 to-teal-500",
  },
];

function TopBar({ settings }: { settings: SiteSettings }) {
  return (
    <div className="bg-[#070B18] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-5 py-2.5 text-xs sm:flex-row sm:justify-end sm:gap-6 lg:px-8">
        {settings.phone && (
          <a
            href={`tel:${settings.phone}`}
            className="flex items-center gap-2 text-white/70 transition hover:text-cyan-300"
          >
            <Phone size={14} />
            <span>{settings.phone}</span>
          </a>
        )}

        {settings.email && (
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-2 text-white/70 transition hover:text-cyan-300"
          >
            <Mail size={14} />
            <span>{settings.email}</span>
          </a>
        )}
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 shadow-lg shadow-violet-500/25">
      <div className="absolute inset-0 bg-white/10" />

      <div className="relative grid grid-cols-2 gap-1">
        <span className="h-3 w-3 rounded-full bg-white" />
        <span className="h-3 w-3 rounded-full bg-white/80" />
        <span className="h-3 w-3 rounded-full bg-white/80" />
        <span className="h-3 w-3 rounded-full bg-white" />
      </div>
    </div>
  );
}

function Navbar({ settings }: { settings: SiteSettings }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <LogoMark />

          <div>
            <span className="block text-xl font-black tracking-tight text-[#0A1020]">
              {settings.siteName || "CloverPay"}
            </span>

            <span className="hidden text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 sm:block">
              {settings.tagline || "Point of Sale Solutions"}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <button className="group flex items-center gap-1.5 text-sm font-bold text-slate-600 transition hover:text-violet-600">
            Our Offerings
            <ChevronDown
              size={16}
              className="transition-transform group-hover:rotate-180"
            />
          </button>

          <a
            href="#products"
            className="text-sm font-bold text-slate-600 transition hover:text-violet-600"
          >
            Products
          </a>

          <a
            href="#apps"
            className="text-sm font-bold text-slate-600 transition hover:text-violet-600"
          >
            Apps
          </a>
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-[#0A1020] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-violet-500/20"
        >
          Contact Us
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </header>
  );
}

function Hero({ settings }: { settings: SiteSettings }) {
  const hero = settings.hero;

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % sliderImages.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = sliderImages[activeSlide];

  return (
    <section className="relative overflow-hidden bg-[#070B18] text-white">
      <div className="absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute right-[-150px] top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute bottom-[-250px] left-1/3 h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-20">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-sm font-bold text-cyan-300 backdrop-blur-xl">
            <Sparkles size={15} />

            {hero?.badge || "Modern POS solutions for growing businesses"}
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[76px]">
            {hero?.title || "Point-of-Sale"}

            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              {hero?.highlight || "System"}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            {hero?.description ||
              "Powerful, easy-to-use POS solutions designed for restaurants and retailers. Accept payments, manage your business and create better customer experiences — all from one place."}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-7 py-4 font-bold text-white shadow-xl shadow-violet-500/25 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/30"
            >
              Contact Us

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-7 py-4 font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              Explore Products
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium text-slate-400">
            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15">
                <Check size={13} className="text-emerald-400" />
              </span>
              Easy to use
            </span>

            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/15">
                <Check size={13} className="text-cyan-400" />
              </span>
              Built for business
            </span>

            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-400/15">
                <Check size={13} className="text-violet-400" />
              </span>
              Flexible solutions
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="relative h-[460px] overflow-hidden rounded-[1.5rem] bg-slate-900 sm:h-[540px]">
              {sliderImages.map((slide, index) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                    index === activeSlide
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/30 to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/50 via-transparent to-transparent" />

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs font-bold text-white backdrop-blur-xl">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Live payment system
              </div>

              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/30 backdrop-blur-xl">
                <CreditCard size={18} className="text-cyan-300" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="max-w-md">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                    {currentSlide.eyebrow}
                  </p>

                  <h2 className="text-2xl font-black leading-tight sm:text-3xl">
                    {currentSlide.title}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-white/70">
                    {currentSlide.description}
                  </p>
                </div>

                <div className="mt-7 flex items-end justify-between">
                  <div className="flex gap-2">
                    {sliderImages.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        aria-label={`Go to slide ${index + 1}`}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1.5 rounded-full transition-all ${
                          index === activeSlide
                            ? "w-8 bg-white"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold text-white/80 backdrop-blur-xl sm:flex">
                    <Zap size={13} className="text-yellow-300" />
                    Smart checkout
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/10 bg-[#10172A]/90 p-4 shadow-2xl backdrop-blur-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10">
                <TrendingUp size={19} className="text-emerald-400" />
              </div>

              <div>
                <p className="text-xs text-slate-400">Business growth</p>
                <p className="text-sm font-black text-white">Made simpler</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-white/10 bg-[#10172A]/90 p-4 shadow-2xl backdrop-blur-xl lg:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10">
                <ShieldCheck size={19} className="text-violet-300" />
              </div>

              <div>
                <p className="text-xs text-slate-400">Secure</p>
                <p className="text-sm font-black text-white">Payments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits({ settings }: { settings: SiteSettings }) {
  const benefits =
    settings.benefits && settings.benefits.length > 0
      ? settings.benefits
      : [
          { text: "0% PROCESSING FEES" },
          { text: "NO SETUP FEES" },
          { text: "FREE POS SOLUTION" },
        ];

  return (
    <section className="relative z-10 bg-white px-5 py-7 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="group flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_15px_45px_rgba(124,58,237,0.10)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/20">
              <Check size={14} strokeWidth={3} />
            </span>

            <span className="text-sm font-black tracking-wide text-slate-800 sm:text-base">
              {benefit.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.05)] transition duration-500 hover:-translate-y-2 hover:border-violet-200 hover:shadow-[0_25px_60px_rgba(124,58,237,0.12)]">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-xl">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          {product.name}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-black tracking-tight text-slate-950">
          {product.name}
        </h3>

        <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-500">
          {product.description}
        </p>

        <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <ul className="space-y-3">
            {product.specs.map((item, index) => (
              <li
                key={item.id || `${product.id}-spec-${index}`}
                className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-sm">
                  <Check size={11} strokeWidth={3} />
                </span>

                {item.spec}
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#contact"
          className="group/link mt-5 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-black text-violet-600 transition hover:text-violet-800"
        >
          Contact Us

          <ArrowRight
            size={18}
            className="transition-transform group-hover/link:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadProducts() {
      try {
        const response = await fetch("/api/products?limit=100&depth=1", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch Products");
        }

        const data = await response.json();

        if (mounted) {
          setProducts(Array.isArray(data.docs) ? data.docs : []);
        }
      } catch (error) {
        console.error("Failed to load Products:", error);

        if (mounted) {
          setProducts([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      id="products"
      className="bg-[#F7F8FC] px-5 py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet-600">
            Find your perfect setup
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
            Customize the perfect blend of devices and apps.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">
            Choose the hardware and tools that fit the way your business
            works. From countertop payments to mobile checkout, there is a
            solution for every need.
          </p>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm"
              >
                <div className="h-56 animate-pulse bg-slate-200" />

                <div className="space-y-4 p-6">
                  <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200" />

                  <div className="h-16 animate-pulse rounded bg-slate-100" />

                  <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
              <CreditCard size={25} />
            </div>

            <p className="mt-4 font-bold text-slate-700">
              No products available.
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Add products from your Payload CMS dashboard.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Apps() {
  return (
    <section id="apps" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-600">
            Powerful business tools
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Useful apps that make managing a business easier.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">
            Get more from your POS with tools designed to help you connect
            with customers, increase sales and simplify daily operations.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
          {apps.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              className="group flex flex-col items-center rounded-[1.75rem] border border-slate-200 bg-white px-5 py-8 text-center shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-2 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,23,42,0.10)]"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg transition duration-300 group-hover:scale-110`}
              >
                <Icon size={27} />
              </div>

              <h3 className="mt-5 font-black text-slate-900">{name}</h3>

              <span className="mt-1 text-xs font-semibold text-slate-400 transition group-hover:text-violet-500">
                Learn more
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA({ settings }: { settings: SiteSettings }) {
  const cta = settings.contactCTA;

  return (
    <section id="contact" className="px-5 pb-20 lg:px-8 lg:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#070B18]">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-600/25 blur-[100px]" />

        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-[110px]" />

        <div className="relative px-6 py-16 text-center sm:px-12 lg:px-20 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08),transparent_55%)]" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-sm font-bold text-cyan-300 backdrop-blur-xl">
              <Sparkles size={14} />

              {cta?.badge || "Let's get started"}
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              {cta?.title || "Contact Us"}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              {cta?.description ||
                "Ready to simplify your payments and run your business with confidence? Our team is here to help you find the right POS solution."}
            </p>

            <a
              href={`tel:${settings.phone || ""}`}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-slate-950 shadow-2xl transition hover:-translate-y-1 hover:bg-cyan-50"
            >
              <Phone size={18} />

              {cta?.buttonText || "Contact Us"}

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark />

            <div>
              <p className="font-black text-slate-950">
                {settings.siteName || "CloverPay"}
              </p>

              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                {settings.tagline || "Point of Sale Solutions"}
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
            {settings.footer?.description ||
              "Modern point-of-sale solutions for businesses."}
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm font-bold text-slate-500">
          <a
            href="#products"
            className="transition hover:text-violet-600"
          >
            Products
          </a>

          <a
            href="#apps"
            className="transition hover:text-violet-600"
          >
            Apps
          </a>

          <a
            href="#contact"
            className="transition hover:text-violet-600"
          >
            Contact
          </a>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5 text-center text-xs font-medium text-slate-400">
        © {new Date().getFullYear()}{" "}
        {settings.footer?.copyright ||
          `${settings.siteName || "CloverPay"}. All rights reserved.`}
      </div>
    </footer>
  );
}

export default function Home() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      try {
        const response = await fetch("/api/site-settings?limit=1", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch Site Settings");
        }

        const data = await response.json();

        if (mounted) {
          setSettings(data.docs?.[0] || {});
        }
      } catch (error) {
        console.error("Failed to load Site Settings:", error);

        if (mounted) {
          setSettings({});
        }
      }
    }

    loadSettings();

    return () => {
      mounted = false;
    };
  }, []);

  if (!settings) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070B18]">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-xl shadow-violet-500/20">
            <Sparkles className="text-white" size={24} />
          </div>

          <p className="text-sm font-semibold text-slate-400">
            Loading your experience...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white font-sans text-slate-950">
      <TopBar settings={settings} />

      <Navbar settings={settings} />

      <Hero settings={settings} />

      <Benefits settings={settings} />

      <Products />

      <Apps />

      <ContactCTA settings={settings} />

      <Footer settings={settings} />
    </main>
  );
}

