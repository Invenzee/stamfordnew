import {
  Globe,
  LayoutDashboard,
  MessageCircle,
  PenLine,
  Phone,
  ShieldCheck,
  Snowflake,
  ThumbsUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import { ChatButton, QuoteButton } from "@/components/LeadCtas";
import LeadForm from "@/components/LeadForm";

const snowflakes = [
  { left: "4%", delay: "0s", duration: "12s", size: 18 },
  { left: "12%", delay: "1.6s", duration: "15s", size: 14 },
  { left: "21%", delay: "0.4s", duration: "11s", size: 22 },
  { left: "29%", delay: "2.4s", duration: "14s", size: 12 },
  { left: "38%", delay: "0.8s", duration: "16s", size: 18 },
  { left: "47%", delay: "2s", duration: "13s", size: 16 },
  { left: "56%", delay: "0.2s", duration: "12s", size: 20 },
  { left: "64%", delay: "1.2s", duration: "17s", size: 14 },
  { left: "73%", delay: "2.8s", duration: "11s", size: 22 },
  { left: "81%", delay: "0.6s", duration: "14s", size: 16 },
  { left: "89%", delay: "1.8s", duration: "13s", size: 18 },
  { left: "96%", delay: "0.3s", duration: "15s", size: 12 },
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
      <div className="xmas-snow pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        {snowflakes.map((flake) => (
          <Snowflake
            key={flake.left}
            aria-hidden="true"
            className="xmas-flake"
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

      <Image
        src="/christmas/cartoon-garland.png"
        alt=""
        width={520}
        height={120}
        priority
        className="xmas-figure top-1 left-1/2 w-[min(420px,70%)] -translate-x-1/2"
      />
      <Image
        src="/christmas/cartoon-santa.png"
        alt=""
        width={280}
        height={380}
        className="xmas-figure xmas-bob bottom-0 left-0 hidden w-40 sm:block lg:w-52"
      />
      <Image
        src="/christmas/cartoon-tree.png"
        alt=""
        width={160}
        height={220}
        className="xmas-figure xmas-sway xmas-sway-base bottom-0 left-36 hidden w-24 lg:block"
      />
      <Image
        src="/christmas/cartoon-sleigh.png"
        alt=""
        width={420}
        height={220}
        className="xmas-figure xmas-float right-0 bottom-0 z-[1] hidden w-72 md:block lg:w-80"
      />

      <div className="site-container relative z-10 py-10 lg:py-14">
        <div className="flex items-start justify-between gap-8 max-sm:flex-col">
          <div className="flex w-[65%] max-sm:w-full flex-col items-start text-left">
            <span className="xmas-kicker font-body text-[11px] font-bold tracking-[0.2em] uppercase">
              Happy Holidays · Stamford Publishers
            </span>

            <h1 className="mt-5 font-heading text-[32px] leading-[1.1] font-semibold text-white sm:text-[42px] lg:text-[52px]">
              Begin Your Publishing Journey
              with Stamford Publishers
            </h1>

            <p className="mt-3 font-body text-base leading-relaxed text-white/90 sm:text-lg">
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
                    className="h-5 w-5 shrink-0 text-[#c8102e]"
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
              <a href="tel:+15625732551" className="btn btn-secondary btn-md">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call (562) 573-2551
              </a>
            </div>
          </div>

          <div className="relative z-10 w-[35%] max-sm:w-full">
            <div className="xmas-form relative z-10 overflow-hidden rounded-2xl bg-white shadow-xl">
              <div className="xmas-form-head px-6 py-5">
                <h2 className="font-body text-xl font-bold tracking-wide text-white uppercase">
                  Let&apos;s Get Started
                </h2>
                <p className="mt-1 font-body text-sm text-white/90">
                  Holiday Offer: Up to 60% Off
                </p>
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
