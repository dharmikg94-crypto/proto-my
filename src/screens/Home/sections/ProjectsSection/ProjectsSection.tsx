import React from "react";
import { Button } from "../../../../components/ui/button";

export const ProjectsSection = (): JSX.Element => {
  const backgroundElements = [
    {
      className:
        "w-[184px] h-[184px] top-0 left-0 bg-[#eb59394c] rounded-[92px] blur-[112px]",
    },
    {
      className:
        "w-[184px] h-[184px] top-0 left-[148px] bg-[#eb99394c] rounded-[92px] blur-[112px]",
    },
    {
      className:
        "w-[184px] h-[184px] top-[158px] left-14 bg-[#ebb9394c] rounded-[92px] blur-[112px]",
    },
  ];

  return (
    <section className="w-full relative">
      <div className="flex flex-col items-start justify-start relative">
        <div className="flex flex-col items-start gap-[114px] relative">
          <div className="flex flex-col items-start gap-[5px] relative">
            <div className="relative">
              <h1 className="[-webkit-text-stroke:1px_transparent] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] [-webkit-background-clip:text] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-transparent text-[66px] tracking-[0] leading-[normal]">
                Designs that stands out
              </h1>

              <h1 className="absolute top-px left-[5px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-transparent text-[66px] tracking-[0] leading-[normal]">
                Designs that stands out
              </h1>
            </div>

            <div className="w-[54px] h-[9px] border border-solid border-transparent [border-image:linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)]" />
          </div>

          <div className="relative">
            <Button className="relative w-[269px] h-16 border border-solid border-transparent [border-image:linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-[25px] tracking-[0] leading-[normal] h-auto">
              View More Work
            </Button>

            <div className="absolute top-[18px] left-[27px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-[25px] tracking-[0] leading-[normal] whitespace-nowrap pointer-events-none">
              View More Work
            </div>
          </div>
        </div>

        <div className="absolute w-[332px] h-[342px] top-0 right-0">
          <div className="relative h-[342px]">
            {backgroundElements.map((element, index) => (
              <div
                key={`bg-element-${index}`}
                className={`absolute ${element.className}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
