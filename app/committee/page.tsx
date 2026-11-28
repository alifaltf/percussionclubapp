import type { Metadata } from "next";

import MainboardCard from "@/components/ui/MainboardCard";
import Reveal from "@/components/ui/Reveal";
import EmptyState from "@/components/ui/EmptyState";
import { UsersIcon } from "@/components/ui/icons";
import { REAL_MAINBOARD_MEMBERS } from "@/data/mainboard";

export const metadata: Metadata = {
  title: "Committee | IIUM Percussion Club",
  description:
    "Meet the student leaders behind IIUM Percussion Club.",
};

export default function CommitteePage() {
  return (
    <main className="flex-1 bg-white">
      <section className="border-b border-[#E8E8E8] bg-[#F8F8F6] py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
              Our Committee
            </span>

            <h1 className="mt-5 font-serif text-5xl font-semibold tracking-tight text-[#111111] sm:text-6xl">
              Meet the Mainboard
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#666666] sm:text-lg">
              The student leaders responsible for guiding the club, organising
              activities, supporting our members, and keeping the rhythm moving.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {REAL_MAINBOARD_MEMBERS.length === 0 ? (
            <EmptyState
              icon={<UsersIcon className="h-5 w-5" />}
              title="Mainboard details coming soon"
              description="We're preparing this year's committee introductions. Check back soon to meet the team."
            />
          ) : (
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {REAL_MAINBOARD_MEMBERS.map((member, index) => (
                <Reveal key={member.position} delayMs={(index % 3) * 100}>
                  <MainboardCard {...member} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}