import type { Metadata } from "next";
import { Journey } from "@/components/sections/Journey";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "The career journey of Alfahad Ansari, from MERN stack intern to AI Full Stack Developer building business automation at The Starter Labs.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <div className="pt-16">
      <Journey showLink={false} />
      <Experience journeyLink={false} />
      <Achievements />
    </div>
  );
}
