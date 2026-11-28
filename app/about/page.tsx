import Image from "next/image";
import type { Metadata } from "next";

import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { getSiteSettings } from "@/lib/supabase/settings";
import { DEFAULT_SITE_SETTINGS } from "@/types/settings";

const WHAT_WE_DO = [
  {
    number: "01",
    title: "Perform",
    description:
      "Bringing rhythm and energy to university events, showcases, ceremonies, and performances.",
  },
  {
    number: "02",
    title: "Train",
    description:
      "Developing members through regular practices, percussion techniques, and collaborative rehearsals.",
  },
  {
    number: "03",
    title: "Connect",
    description:
      "Building friendships and teamwork through a shared passion for rhythm, music, and performance.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Giving members opportunities to build confidence, leadership, discipline, and stage experience.",
  },
];

const VALUES = [
  {
    title: "Teamwork",
    description:
      "Every rhythm works because we listen, respond, and perform together.",
  },
  {
    title: "Discipline",
    description:
      "Consistent practice and commitment are at the heart of every strong performance.",
  },
  {
    title: "Creativity",
    description:
      "We explore new rhythms, arrangements, and ways of expressing ourselves through percussion.",
  },
  {
    title: "Community",
    description:
      "The club is more than performance — it is a place to belong, contribute, and grow together.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings().catch(() => DEFAULT_SITE_SETTINGS);

  return {
    title: `About | ${settings.club_name}`,
    description: `Discover the story, activities, and community behind ${settings.club_name}.`,
  };
}

export default async function AboutPage() {
  const settings = await getSiteSettings().catch(() => DEFAULT_SITE_SETTINGS);

  return (
    <main className="flex-1 bg-white">
      {/* Hero */}
      <section className="border-b border-[#E8E8E8]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center px-6 py-20 sm:py-28 lg:px-8 lg:py-32">
            <div className="max-w-xl">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
                  About the Club
                </span>
              </Reveal>

              <Reveal delayMs={100}>
                <h1 className="mt-5 font-serif text-5xl font-semibold tracking-tight text-[#111111] sm:text-6xl lg:text-7xl">
                  More than rhythm.
                  <br />
                  <span className="text-[#666666]">A community.</span>
                </h1>
              </Reveal>

              <Reveal delayMs={200}>
                <p className="mt-7 max-w-lg text-base leading-8 text-[#666666] sm:text-lg">
                  Discover the people, passion, and purpose behind{" "}
                  {settings.club_name}.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-[650px]">
            <Image
              src={settings.about_image_url || "/images/about/about-club.jpg"}
              alt={`${settings.club_name} members`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-8">
          <Reveal>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
                Our Story
              </span>

              <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
                {settings.about_heading}
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-[#555555] sm:text-xl sm:leading-9">
                {settings.about_text}
              </p>

              <div className="mt-10 border-l-2 border-[#C8A928] pl-6">
                <p className="font-serif text-2xl leading-relaxed text-[#222222]">
                  Rhythm brings us together. Performance gives us a voice.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-y border-[#E8E8E8] bg-[#F8F8F6] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
                What We Do
              </span>

              <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
                Learn. Perform. Grow together.
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 border-t border-[#DADADA] md:grid-cols-2">
            {WHAT_WE_DO.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 80}>
                <div className="border-b border-[#DADADA] py-10 md:odd:pr-10 md:even:border-l md:even:pl-10">
                  <span className="font-mono text-xs text-[#999999]">
                    {item.number}
                  </span>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#111111]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-md leading-7 text-[#666666]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
                  Our Values
                </span>

                <h2 className="mt-4 max-w-md font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
                  The principles behind every beat.
                </h2>
              </div>

              <p className="max-w-xl self-end text-base leading-8 text-[#666666] sm:text-lg">
                Being part of percussion is not only about learning an
                instrument. It is about learning how to contribute to something
                bigger than yourself.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delayMs={index * 70}>
                <div className="border-t border-[#C8A928] pt-6">
                  <h3 className="font-serif text-xl font-semibold text-[#111111]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#666666]">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Club Life */}
      <section className="bg-[#111111] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
                  Club Life
                </span>

                <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                  Where the rhythm happens.
                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                  From rehearsals to performances, every session is an
                  opportunity to improve together and create something memorable.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="border-t border-white/20">
                <div className="grid grid-cols-[130px_1fr] gap-5 border-b border-white/20 py-7">
                  <span className="text-sm text-white/45">Location</span>
                  <span className="text-sm leading-6 text-white">
                    {settings.location}
                  </span>
                </div>

                <div className="grid grid-cols-[130px_1fr] gap-5 border-b border-white/20 py-7">
                  <span className="text-sm text-white/45">Rehearsal</span>
                  <span className="text-sm leading-6 text-white">
                    {settings.rehearsal_schedule}
                  </span>
                </div>

                <div className="grid grid-cols-[130px_1fr] gap-5 py-7">
                  <span className="text-sm text-white/45">Community</span>
                  <span className="text-sm leading-6 text-white">
                    Students united by rhythm, performance, and friendship.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
              Be Part of the Rhythm
            </span>

            <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
              Your next beat could start here.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-[#666666]">
              Interested in performing, learning percussion, or becoming part of
              the club community?
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href={settings.join_us_url || "/#contact"}>
                Join Us
              </Button>

              <Button href="/#contact" variant="outline">
                Contact Us
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}