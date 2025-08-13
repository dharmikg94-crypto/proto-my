import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const SkillsSection = (): JSX.Element => {
  const projectCards = [
    {
      title: "onlinevirtuoso",
      backgroundImage: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-26.png",
    },
    {
      title: "Petes",
      backgroundImage: "https://c.animaapp.com/me9qhg3cktE7gc/img/frame-27.png",
    },
  ];

  const paginationDots = [
    { active: true },
    { active: false },
    { active: false },
    { active: false },
  ];

  const skillTags = [
    "Landing Page",
    "Product Design",
    "Animation",
    "Glassmorphism",
    "Cards",
  ];

  return (
    <section className="flex flex-col w-full items-center gap-12 px-[71px] py-[97px] relative">
      <div className="flex w-full max-w-[1298px] items-center justify-between relative">
        <div className="ml-auto">
          <Button className="h-auto px-10 py-5 rounded-[60px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] text-white text-xl font-semibold [font-family:'Inter',Helvetica] tracking-[-0.30px] hover:opacity-90">
            See All
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-12 relative">
        <div className="flex flex-col items-center gap-12 relative">
          <div className="flex items-center relative">
            <div className="flex flex-wrap w-full max-w-[1290px] items-center gap-6">
              {projectCards.map((card, index) => (
                <Card
                  key={index}
                  className="w-[633px] h-[371px] rounded-[20px] border-0 overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                  style={{
                    background: `linear-gradient(190deg,rgba(0,0,0,0) 44%,rgba(0,0,0,0.36) 83%,rgba(0,0,0,0.5) 100%), url(${card.backgroundImage}) 50% 50% / cover, linear-gradient(0deg,rgba(255,255,255,1) 0%,rgba(255,255,255,1) 100%)`,
                  }}
                >
                  <CardContent className="flex flex-col justify-between h-full p-2.5">
                    <div className="flex justify-end">
                      <Button
                        size="icon"
                        className="w-16 h-16 rounded-[60px] border border-[#fd8439] bg-transparent hover:bg-[#fd8439]/10 -rotate-90"
                      >
                        <img
                          className="w-full h-full rotate-90"
                          alt="Arrow down"
                          src="https://c.animaapp.com/me9qhg3cktE7gc/img/ui-icon-arrow-down-light.svg"
                        />
                      </Button>
                    </div>

                    <div className="flex items-end p-2.5">
                      <h3 className="text-orange-25 text-[40px] font-semibold [font-family:'Inter',Helvetica] tracking-[-0.60px] leading-normal">
                        {card.title}
                      </h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-[11.31px]">
            {paginationDots.map((dot, index) => (
              <div
                key={index}
                className={`h-[15.08px] rounded-[20.74px] ${
                  dot.active
                    ? "w-[60.32px] bg-orange-400"
                    : "w-[15.08px] bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          {skillTags.map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="h-auto px-8 py-[15px] bg-gray-100 text-black text-xl font-normal [font-family:'Inter',Helvetica] rounded-3xl hover:bg-gray-200 cursor-pointer"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex flex-col items-start gap-6">
          <div className="flex items-end gap-[18px]">
            <h2 className="text-gray-700 text-5xl font-semibold [font-family:'Sora',Helvetica] tracking-[-0.72px] leading-normal">
              onlinevirtuoso-Music UI Design
            </h2>

            <Button
              size="icon"
              className="w-[58px] h-[58px] bg-orange-400 rounded-[60px] border-2 border-[#fd8439] hover:bg-orange-400/90 -rotate-90"
            >
              <img
                className="w-full h-full rotate-90"
                alt="Arrow right"
                src="https://c.animaapp.com/me9qhg3cktE7gc/img/icon---outlined---directions---straight-arrows---down-right.svg"
              />
            </Button>
          </div>

          <p className="w-[742px] text-gray-700 text-xl text-center [font-family:'Inter',Helvetica] tracking-[-0.30px] leading-normal">
            To understand the market we did a competitor analysis to see how we
            can be different and compete with other products.
          </p>
        </div>
      </div>
    </section>
  );
};
