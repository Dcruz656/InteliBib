
import { EventsCalendar } from "@/components/events-calendar";
import { InnovationServices } from "@/components/innovation-services";
import { Stats } from "@/components/stats";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <InnovationServices />
      <Stats />
      <EventsCalendar />
    </div>
  );
}
