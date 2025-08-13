import React from "react";

export const HeroSection = (): JSX.Element => {
  const skillTags = [
    {
      text: "DASHBOARD",
      className: "absolute top-[647px] left-[97px] w-[371px] h-[88px]",
      textClassName: "left-11",
    },
    {
      text: "WEB DEVELOPMENT",
      className: "absolute top-[647px] left-[501px] w-[506px] h-[88px]",
      textClassName: "left-[30px]",
    },
    {
      text: "WEB DESIGN",
      className: "absolute top-[647px] left-[1040px] w-[339px] h-[88px]",
      textClassName: "left-[30px]",
    },
    {
      text: "WIREFRAME",
      className: "absolute top-[559px] left-[1105px] w-[334px] h-[88px]",
      textClassName: "left-8",
    },
    {
      text: "LOGO",
      className: "absolute top-[471px] left-[903px] w-[273px] h-[88px]",
      textClassName: "left-[74px]",
    },
    {
      text: "GUIDELINE",
      className:
        "absolute top-[471px] left-[42px] w-[274px] h-[88px] rotate-[-51.23deg]",
      textClassName: "left-5",
    },
    {
      text: "GRAPHICS",
      className:
        "absolute top-[314px] left-[903px] w-[330px] h-[88px] rotate-[-28.65deg]",
      textClassName: "left-[51px]",
    },
    {
      text: "PROTOTYPE",
      className: "absolute top-[559px] left-[702px] w-[293px] h-[88px]",
      textClassName: "left-[15px]",
    },
    {
      text: "BANNER",
      className:
        "absolute top-[418px] left-[1110px] w-[269px] h-[88px] rotate-[27.28deg]",
      textClassName: "left-11",
    },
    {
      text: "APPLICATION",
      className: "absolute top-[559px] left-[198px] w-[335px] h-[88px]",
      textClassName: "left-[23px]",
    },
  ];

  return (
    <section className="w-full h-[745px] relative">
      <div className="relative h-[745px]">
        <div className="absolute w-full h-[735px] top-2.5 left-0 bg-[#181818]" />

        <div className="absolute w-full h-[735px] top-0 left-0 bg-[linear-gradient(0deg,rgba(235,89,57,1)_0%,rgba(235,89,57,0)_100%)]" />

        {skillTags.map((tag, index) => (
          <div key={index} className={tag.className}>
            <div className="relative w-full h-[88px] rounded-[10px] border border-solid border-[#fff4f1]">
              <div
                className={`absolute top-3 ${tag.textClassName} [font-family:'Space_Grotesk',Helvetica] font-normal text-white text-5xl tracking-[0] leading-[64px] whitespace-nowrap`}
              >
                {tag.text}
              </div>
            </div>
          </div>
        ))}

        <img
          className="absolute w-full h-2.5 top-[735px] left-0"
          alt="Line"
          src="https://c.animaapp.com/me9qhg3cktE7gc/img/line-33.svg"
        />
      </div>
    </section>
  );
};
