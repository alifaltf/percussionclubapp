import Button from "@/components/ui/Button";
import MainboardCard from "@/components/ui/MainboardCard";
import Reveal from "@/components/ui/Reveal";
import EmptyState from "@/components/ui/EmptyState";
import { UsersIcon } from "@/components/ui/icons";
import { REAL_MAINBOARD_MEMBERS } from "@/data/mainboard";

export default function Mainboard() {
  const previewMembers = REAL_MAINBOARD_MEMBERS.slice(0, 3);

  return (
    <section id="mainboard" className="bg-[#F8F8F6] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
            Our Mainboard
          </span>

          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
            Meet the Mainboard
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#666666] sm:text-lg">
            Behind every performance is a dedicated team of student leaders
            committed to guiding the IIUM Percussion Club.
          </p>
        </Reveal>

        {previewMembers.length === 0 ? (
          <div className="mt-16">
            <EmptyState
              icon={<UsersIcon className="h-5 w-5" />}
              title="Mainboard details coming soon"
              description="We're putting together introductions for this year's mainboard. Check back soon to meet the team."
            />
          </div>
        ) : (
          <>
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {previewMembers.map((member, index) => (
                <Reveal key={member.position} delayMs={(index % 3) * 100}>
                  <MainboardCard {...member} />
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={200}>
              <div className="mt-12 flex justify-center">
                <Button href="/committee" variant="outline">
                  View Full Committee
                </Button>
              </div>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}