import {
  Globe,
  LayoutDashboard,
  MessageCircle,
  PenLine,
  Phone,
  ShieldCheck,
  ThumbsUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import HeroBookCarousel from "@/components/HeroBookCarousel";
import { ChatButton, QuoteButton } from "@/components/LeadCtas";
import LeadForm from "@/components/LeadForm";

const snowflakes = [
  { left: "4%", delay: "0s", duration: "12s", size: 5 },
  { left: "12%", delay: "2.4s", duration: "15s", size: 4 },
  { left: "23%", delay: "1.1s", duration: "11s", size: 6 },
  { left: "37%", delay: "3.6s", duration: "14s", size: 3 },
  { left: "48%", delay: "0.6s", duration: "13s", size: 5 },
  { left: "61%", delay: "2s", duration: "16s", size: 4 },
  { left: "73%", delay: "4.2s", duration: "12s", size: 6 },
  { left: "84%", delay: "1.8s", duration: "15s", size: 3 },
  { left: "92%", delay: "3s", duration: "11s", size: 5 },
];

const features = [
  { icon: ThumbsUp, label: "Client Satisfaction Guaranteed" },
  { icon: Users, label: "Expert Author Support" },
  { icon: LayoutDashboard, label: "Personalized Client Dashboard" },
  { icon: Globe, label: "Global Book Distribution" },
  { icon: PenLine, label: "Professional Editing & Design" },
  { icon: ShieldCheck, label: "100% Author Ownership" },
];

export default function Hero() {
  return (
    <section className="xmas-hero relative overflow-hidden">
      <Image
        src="/christmas/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
      <div className="xmas-hero-wash pointer-events-none absolute inset-0" />
      <div className="xmas-snow pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        {snowflakes.map((flake) => (
          <span
            key={flake.left}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              width: flake.size,
              height: flake.size,
            }}
          />
        ))}
      </div>

      <div className="site-container relative z-10 py-10 lg:py-14">
        <div className="flex items-start justify-between max-sm:flex-col gap-8">
          <div className="flex w-[65%] max-sm:w-full flex-col items-start text-left">
            <div className="flex items-center gap-3">
              <Image
                src="/christmas/holly.jpg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-[#c6a15a]"
              />
              <span className="xmas-kicker font-body text-[11px] font-bold tracking-[0.2em] uppercase">
                Happy Holidays · Stamford Publishers
              </span>
            </div>

            <h1 className="mt-5 font-heading text-[32px] leading-[1.1] font-semibold text-heading sm:text-[42px] lg:text-[58px]">
              Begin Your Publishing Journey
              with Stamford Publishers
            </h1>

            <p className="mt-3 font-body text-base leading-relaxed text-black/80 sm:text-lg">
              Whether you&apos;re publishing your first book or adding to an
              established portfolio, Stamford Publishers delivers comprehensive
              publishing solutions designed around your unique goals, guiding you
              through every stage of the publishing process with expert support
              and personalized service.
            </p>

            <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="xmas-feature flex items-center gap-3 rounded-lg px-4 py-3.5"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#146b45]"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-[15px] leading-snug text-black">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteButton className="btn btn-primary btn-md">
                Get A Quote
              </QuoteButton>
              <ChatButton className="btn btn-secondary btn-md">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat Now
              </ChatButton>
              <a
                href="tel:+15625732551"
                className="btn btn-secondary btn-md"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call (562) 573-2551
              </a>
            </div>
          </div>

          <div className="relative z-10 w-[35%] max-sm:w-full lg:justify-self-end">
            <HeroBookCarousel />

            <div className="xmas-form relative z-10 overflow-hidden rounded-2xl bg-white/92 shadow-xl backdrop-blur-sm">
              <div className="xmas-form-head flex items-center justify-between gap-3 px-6 py-5">
                <div>
                  <h2 className="font-body text-xl font-bold tracking-wide text-white uppercase">
                    Let&apos;s Get Started
                  </h2>
                  <p className="mt-1 font-body text-sm text-[#f6e7c1]">
                    Holiday Offer: Up to 30% Off
                  </p>
                </div>
                <Image
                  src="/christmas/books.jpg"
                  alt=""
                  width={68}
                  height={68}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover ring-2 ring-[#f6e7c1]/80"
                />
              </div>

              <LeadForm
                source="/"
                idPrefix="hero"
                submitLabel="Start Project"
                messagePlaceholder="What's in your mind? write down."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
