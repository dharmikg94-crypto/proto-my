import React from "react";
import { AboutMeSection } from "./sections/AboutMeSection/AboutMeSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { IntroductionSection } from "./sections/IntroductionSection/IntroductionSection";
import { NavigationSection } from "./sections/NavigationSection/NavigationSection";
import { PortfolioSection } from "./sections/PortfolioSection/PortfolioSection";
import { ProjectsSection } from "./sections/ProjectsSection/ProjectsSection";
import { ServicesSection } from "./sections/ServicesSection/ServicesSection";
import { SkillsSection } from "./sections/SkillsSection/SkillsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection/TestimonialsSection";

const projectCards = [
  {
    src: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-60-2.svg",
    alt: "Frame",
  },
  {
    src: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-60-3.svg",
    alt: "Frame",
  },
  {
    src: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-60.svg",
    alt: "Frame",
  },
  {
    src: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-60-1.svg",
    alt: "Frame",
  },
];

const paginationDots = [
  { active: true },
  { active: false },
  { active: false },
  { active: false },
];

export const Home = (): JSX.Element => {
  return (
    <main
      className="bg-[#ffffff] w-full min-h-screen relative"
      data-model-id="94:179"
    >
      <div className="bg-[#ffffff] w-full relative">
        <div className="w-full relative">
          <div className="w-full relative">
            <div className="w-full h-[809px] opacity-50 relative">
              <div className="w-full h-[711px] mt-[126px] mx-2.5 bg-[#ffdf6238] blur-[112px]" />
            </div>

            <div className="absolute inset-0 flex justify-center">
              <div className="w-[960px] h-full relative">
                <img
                  className="absolute w-px h-full top-0 left-0 object-cover"
                  alt="Line"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/line-12.svg"
                />
                <img
                  className="absolute w-px h-full top-0 left-80 object-cover"
                  alt="Line"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/line-12.svg"
                />
                <img
                  className="absolute w-px h-full top-0 left-[640px] object-cover"
                  alt="Line"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/line-12.svg"
                />
                <img
                  className="absolute w-px h-full top-0 left-[960px] object-cover"
                  alt="Line"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/line-12.svg"
                />
              </div>
            </div>

            <NavigationSection />
            <IntroductionSection />

            <section className="w-full relative">
              <AboutMeSection />
            </section>

            <HeroSection />

            <section className="flex flex-col items-center gap-[39px] py-16 px-[123px]">
              <div className="flex w-full max-w-[1705px] items-start justify-between">
                {projectCards.map((card, index) => (
                  <div
                    key={`project-card-${index}`}
                    className="inline-flex items-end justify-end gap-2.5 relative"
                  >
                    <img
                      className="w-[416px] h-[508px]"
                      alt={card.alt}
                      src={card.src}
                    />
                    <div className="flex w-[114px] h-[114px] items-center justify-center gap-2.5 p-[21px] absolute top-[394px] left-[302px] bg-gray-800 rounded-[57px] -rotate-90">
                      <img
                        className="flex-1 self-stretch grow rotate-90"
                        alt="Icon outlined"
                        src="https://c.animaapp.com/me9qhg3cktE7gc/img/icon---outlined---directions---straight-arrows---up-right-1.svg"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="inline-flex items-start gap-[11.31px]">
                {paginationDots.map((dot, index) => (
                  <div
                    key={`pagination-dot-${index}`}
                    className={`${
                      dot.active
                        ? "w-[60.32px] h-[15.08px] bg-orange-400"
                        : "w-[15.08px] h-[15.08px] bg-gray-200"
                    } rounded-[20.74px]`}
                  />
                ))}
              </div>
            </section>

            <ServicesSection />
            <SkillsSection />
            <PortfolioSection />
            <TestimonialsSection />
            <ProjectsSection />

            <section className="w-full px-[218px] py-16">
              <div className="w-[362px] h-[175px] relative">
                <div className="w-[362px] h-[175px] [font-family:'Inter',Helvetica] font-normal text-transparent text-2xl tracking-[0.48px] leading-6">
                  <span className="text-black tracking-[0.12px] leading-[35px]">
                    I&#39;m currently looking to join a cross-functional team
                    <br />
                    that values improving people&#39;s lives through accessible
                    design{" "}
                  </span>
                </div>
                <div className="absolute h-[31px] top-[37px] left-0 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-2xl text-center tracking-[0.48px] leading-[31px] whitespace-nowrap">
                  cross-functional
                </div>
              </div>
            </section>

            <ContactSection />

            <img
              className="absolute w-[39px] h-10 top-[2561px] left-[280px]"
              alt="Group"
              src="https://c.animaapp.com/me9qhg3cktE7gc/img/group-1410142238.png"
            />
          </div>

          <div className="fixed w-[46px] h-[46px] top-[651px] left-[42px] rotate-[-89.79deg]">
            <img
              className="absolute w-[38px] h-[38px] top-1 left-1 rotate-[89.79deg]"
              alt="Subtract"
              src="https://c.animaapp.com/me9qhg3cktE7gc/img/subtract.svg"
            />
          </div>
        </div>
      </div>
    </main>
  );
};
