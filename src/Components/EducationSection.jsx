import { Element } from "react-scroll";
import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal";

const educationData = [
  {
    icon: GraduationCap,
    degree: "Bachelor of Engineering (B.Eng.) in Computer Engineering",
    school: "Lagos State University of Science and Technology, Nigeria",
    duration: "2025 — 2030",
  },
];

const EducationSection = () => {
  return (
    <Element name="education" id="education" className="relative py-24 md:py-28 border-t border-ink-600/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="eyebrow mb-3">03 / Education</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-mist mb-12 max-w-2xl">
            Education.
          </h2>
        </Reveal>

        <div className="relative max-w-2xl">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-signal/60 via-ink-600 to-transparent" />
          <div className="space-y-8">
            {educationData.map((data, i) => (
              <Reveal key={data.degree} delay={i * 120}>
                <div className="relative pl-[70px]">
                  <div className="node-dot absolute left-0 top-0 w-14 h-14 rounded-2xl bg-ink-800 border border-ink-600 flex items-center justify-center">
                    <data.icon size={22} className="text-signal" />
                  </div>
                  <div className="rounded-2xl border border-ink-600 bg-ink-800/40 p-5 md:p-6">
                    <h3 className="font-display font-semibold text-mist text-lg leading-snug">
                      {data.degree}
                    </h3>
                    <p className="text-mist-muted mt-1 text-sm">{data.school}</p>
                    <p className="font-mono text-xs text-signal/80 mt-2">{data.duration}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Element>
  );
};

export default EducationSection;
