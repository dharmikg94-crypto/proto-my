import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const portfolioCards = [
  {
    id: "ux-designer",
    position: "grid-row-2 grid-col-1",
    category: "User",
    title: "UX Designer",
    skills: ["XD, Miro", "Craft", "Research", "Analytics", "Usability Testing"],
  },
  {
    id: "ui-design",
    position: "grid-row-1 grid-col-2",
    category: "Visual",
    title: "UI Design",
    skills: ["FIGMA", "persona", "Wireframing", "prototype", "User-centric UI"],
  },
  {
    id: "web-designer",
    position: "grid-row-3 grid-col-2",
    category: "App &",
    title: "Web Designer",
    skills: [
      "website",
      "Marketi",
      "Responsive",
      "Bootsratp",
      "HTML & CSS, JAVA",
    ],
  },
  {
    id: "frontend-developer",
    position: "grid-row-2 grid-col-3",
    category: "Web",
    title: "Frontend Developer",
    skills: ["Javascript", "GitHub", "Responsive", "Testing", "visual studio"],
  },
  {
    id: "graphics",
    position: "grid-row-1 grid-col-3",
    category: "vector",
    title: "Graphics",
    skills: ["Logo", "Banner", "Brochures", "Photoshop", "illustrator"],
  },
];

export const PortfolioSection = (): JSX.Element => {
  return (
    <section className="w-full relative">
      <div className="flex flex-col items-start gap-8">
        {/* Header Section */}
        <div className="relative w-full max-w-[487px]">
          {/* Background blur effects */}
          <div className="absolute w-[332px] h-[342px] top-0 left-[155px]">
            <div className="relative h-[342px]">
              <div className="absolute w-[184px] h-[184px] top-0 left-0 bg-[#eb59394c] rounded-[92px] blur-[112px]" />
              <div className="absolute w-[184px] h-[184px] top-0 left-[148px] bg-[#eb99394c] rounded-[92px] blur-[112px]" />
              <div className="absolute w-[184px] h-[184px] top-[158px] left-14 bg-[#ebb9394c] rounded-[92px] blur-[112px]" />
            </div>
          </div>

          {/* Main title */}
          <div className="relative w-[372px] h-[88px] top-[71px]">
            <div className="relative w-[369px] h-[89px] -top-px -left-px">
              <div className="absolute top-0 left-0 [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] [-webkit-background-clip:text] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-white text-[66px] tracking-[0] leading-[normal]">
                The Personals
              </div>
              <div className="absolute top-px left-[5px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-transparent text-[66px] tracking-[0] leading-[normal]">
                The Personals
              </div>
            </div>
          </div>

          {/* Subtitle */}
          <div className="absolute top-[237px] left-1 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] font-normal text-transparent text-[32px] tracking-[0] leading-[normal]">
            (get to know a fella)
          </div>

          {/* Decorative line */}
          <div className="absolute w-[54px] h-[9px] top-[168px] left-0 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)]" />
        </div>

        {/* Portfolio Grid */}
        <div className="relative w-full max-w-[1524px] grid grid-cols-3 gap-[6px] mt-[400px]">
          {portfolioCards.map((card) => (
            <Card
              key={card.id}
              className={`w-[507px] h-[404px] bg-neutral-900 overflow-hidden border border-solid border-transparent [border-image:linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] ${card.position}`}
            >
              <CardContent className="p-0 relative h-full">
                {/* Header */}
                <div className="absolute top-[29px] left-[29px]">
                  <div className="[font-family:'Inter',Helvetica] font-normal text-grey-color text-2xl tracking-[0] leading-[normal]">
                    {card.category}
                  </div>
                  <div className="mt-[19px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] font-semibold text-transparent text-3xl tracking-[0] leading-[normal]">
                    {card.title}
                  </div>
                </div>

                {/* Skills list */}
                <div className="absolute top-[137px] left-[29px] space-y-[51px]">
                  {card.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="[font-family:'Inter',Helvetica] font-normal text-grey-color text-2xl tracking-[0] leading-[normal]"
                    >
                      {skill}
                    </div>
                  ))}
                </div>

                {/* Vector icon */}
                <img
                  className="absolute w-[11px] h-[22px] top-20 -left-px"
                  alt="Vector"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/vector-11.svg"
                />
              </CardContent>
            </Card>
          ))}

          {/* Central circular element */}
          <div className="absolute w-[138px] h-[138px] top-[533px] left-[693px] rounded-[69px] border-[1.5px] border-solid border-[#e86d03] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)]">
            <div className="relative w-[174px] h-[122px] top-[9px] left-[9px]">
              <div className="absolute w-[74px] h-[74px] top-[23px] left-[23px] rounded-[37px] border-[1.5px] border-solid border-[#fff4f1] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)]" />

              <img
                className="absolute w-9 h-9 top-[42px] left-[42px]"
                alt="Star"
                src="https://c.animaapp.com/me9qhg3cktE7gc/img/star-2.svg"
              />

              <div className="absolute w-[174px] h-[122px] top-0 left-0">
                <div className="top-[104px] left-[58px] rotate-[-179.94deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                  I
                </div>

                <div className="absolute w-[55px] h-[117px] top-1 left-0">
                  <div className="absolute top-[98px] left-11 rotate-[-163.23deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                    Y
                  </div>

                  <div className="top-[93px] left-[30px] rotate-[-146.37deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                    A
                  </div>

                  <div className="absolute w-11 h-[99px] top-0 left-0">
                    <div className="top-[82px] left-[21px] rotate-[-132.51deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                      &apos;
                    </div>

                    <div className="absolute w-[26px] h-[68px] top-[21px] left-0">
                      <div className="top-[51px] left-[11px] rotate-[-118.66deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        S
                      </div>

                      <div className="top-[39px] left-[9px] rotate-[-104.81deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        {""}
                      </div>

                      <div className="top-[27px] left-[5px] rotate-[-90.95deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        S
                      </div>

                      <div className="top-3.5 left-2 rotate-[-73.49deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                        I
                      </div>

                      <div className="top-0 left-[11px] rotate-[-56.62deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        K
                      </div>
                    </div>

                    <div className="top-[9px] left-[22px] rotate-[-40.36deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                      L
                    </div>

                    <div className="absolute w-[17px] h-5 top-0 left-[27px]">
                      <div className="top-px left-1 rotate-[-33.51deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        L
                      </div>

                      <div className="top-0.5 left-2 rotate-[-26.50deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        {""}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="top-px left-11 rotate-[-13.25deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                  -
                </div>

                <div className="top-0 left-[58px] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                  {""}
                </div>

                <div className="absolute w-[57px] h-[121px] top-px left-[65px]">
                  <div className="absolute top-px left-[3px] rotate-[13.25deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                    D
                  </div>

                  <div className="absolute w-[45px] h-[101px] top-[5px] left-3">
                    <div className="top-px left-1 rotate-[29.52deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                      H
                    </div>

                    <div className="absolute w-[34px] h-[79px] top-2.5 left-[11px]">
                      <div className="top-px left-[5px] rotate-[46.38deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                        A
                      </div>

                      <div className="top-[13px] left-3.5 rotate-[60.23deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        R
                      </div>

                      <div className="top-[27px] left-[19px] rotate-[74.09deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                        A
                      </div>

                      <div className="top-[34px] left-[22px] rotate-[87.94deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        {""}
                      </div>

                      <div className="top-[47px] left-[18px] rotate-[101.80deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                        K
                      </div>

                      <div className="top-[61px] left-3 rotate-[119.26deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                        A
                      </div>
                    </div>

                    <div className="absolute top-[83px] left-3.5 rotate-[136.13deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                      T
                    </div>
                  </div>

                  <div className="top-24 left-[13px] rotate-[152.39deg] [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm absolute tracking-[0] leading-[normal]">
                    H
                  </div>

                  <div className="absolute w-3.5 h-[21px] top-[100px] left-0">
                    <div className="top-0 left-[5px] rotate-[166.25deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                      {""}
                    </div>

                    <div className="top-0.5 left-0.5 rotate-[164.40deg] absolute [font-family:'DM_Sans',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal]">
                      R
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
