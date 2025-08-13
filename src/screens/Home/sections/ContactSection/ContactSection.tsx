import React from "react";
import { Button } from "../../../../components/ui/button";

export const ContactSection = (): JSX.Element => {
  const emailLetters = [
    { letter: "D", width: "w-[92px]" },
    { letter: "h", width: "w-[78px]" },
    { letter: "a", width: "w-[82px]" },
  ];

  const emailPart2 = [
    { letter: "r", width: "w-[57px]" },
    { letter: "a", width: "w-[82px]" },
    { letter: "6", width: "w-[86px]" },
  ];

  const emailPart3 = [
    { letter: "2", width: "w-[83px]" },
    { letter: "9", width: "w-[86px]" },
    { letter: "5", width: "w-[81px]" },
    { letter: "@", width: "w-[103px]" },
    { letter: "G", width: "w-24" },
    { letter: "m", width: "w-[117px]" },
    { letter: "a", width: "w-[82px]" },
    { letter: "i", width: "w-[35px]" },
    { letter: "l", width: "w-[35px]" },
    { letter: ".", width: "w-[33px]" },
    { letter: "c", width: "w-[77px]" },
    { letter: "o", width: "w-20" },
    { letter: "m", width: "w-[117px]" },
  ];

  const socialLinks = [
    {
      text: "in",
      href: "https://www.linkedin.com/in/dhara-kathiriya-b5a970227/",
      leftClass: "left-[9px]",
    },
    {
      text: "Dri",
      href: "https://dribbble.com/kathiriya/shots",
      leftClass: "left-0.5",
    },
    {
      text: "Be",
      href: "https://www.behance.net/dharakathiriya",
      leftClass: "left-[7px]",
    },
    {
      text: "Git",
      href: "https://github.com/dhararedi",
      leftClass: "left-[3px]",
    },
    {
      text: "Xing",
      href: "https://www.xing.com/profile/Dhara_Kathiriya043116",
      leftClass: "-left-2.5",
    },
  ];

  const renderLetter = (letter: string, width: string) => (
    <div className={`${width} h-[116px] relative`}>
      <div className="relative w-full h-[117px] -top-px -left-px">
        <div className="top-0 left-0 [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] [-webkit-background-clip:text] [font-family:'Unbounded',Helvetica] font-medium text-transparent text-[93px] absolute tracking-[0] leading-[normal]">
          {letter}
        </div>
        <div className="top-0.5 left-1 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Unbounded',Helvetica] font-medium text-transparent text-[93px] absolute tracking-[0] leading-[normal]">
          {letter}
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full h-[395px] relative">
      <div className="relative h-[395px]">
        <div className="w-full h-[395px] px-[15px]">
          <div className="absolute top-0 left-[500px] [font-family:'Space_Grotesk',Helvetica] font-normal text-grey-color text-[28px] tracking-[0] leading-[64px] whitespace-nowrap">
            Click on my email below to contact me
          </div>

          <div className="absolute w-[197px] top-[315px] left-0 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Unbounded',Helvetica] font-medium text-transparent text-2xl tracking-[0] leading-10">
            Deutschland indien
          </div>

          <div className="absolute w-[132px] top-[325px] right-[15px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Unbounded',Helvetica] font-medium text-transparent text-2xl text-right tracking-[0] leading-[normal]">
            Portfolio 2025
          </div>

          <div className="absolute w-[330px] h-[42px] top-[332px] left-[585px] flex gap-[21px]">
            {socialLinks.map((link, index) => (
              <div key={index} className="w-[42px] h-[42px] relative">
                <Button
                  variant="link"
                  className={`-top-px ${link.leftClass} bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent absolute [font-family:'Unbounded',Helvetica] font-medium text-[22px] text-center tracking-[0] leading-[normal] underline p-0 h-auto`}
                  asChild
                >
                  <a href={link.href} rel="noopener noreferrer" target="_blank">
                    {link.text}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute w-full h-[116px] top-[99px] left-0 flex justify-center">
          <div className="flex items-start">
            <div className="flex">
              {emailLetters.map((item, index) => (
                <div
                  key={`part1-${index}`}
                  className={`${item.width} h-[116px] relative`}
                >
                  {renderLetter(item.letter, item.width)}
                </div>
              ))}
            </div>

            <div className="flex">
              {emailPart2.map((item, index) => (
                <div
                  key={`part2-${index}`}
                  className={`${item.width} h-[116px] relative`}
                >
                  {renderLetter(item.letter, item.width)}
                </div>
              ))}
            </div>

            <div className="flex">
              {emailPart3.map((item, index) => (
                <div
                  key={`part3-${index}`}
                  className={`${item.width} h-[116px] relative`}
                >
                  {renderLetter(item.letter, item.width)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
