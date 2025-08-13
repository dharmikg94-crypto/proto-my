import { ArrowUpRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const IntroductionSection = (): JSX.Element => {
  const socialLinks = [
    {
      text: "in",
      href: "https://www.linkedin.com/in/dhara-kathiriya-b5a970227/",
      leftClass: "left-0",
    },
    {
      text: "Dri",
      href: "https://dribbble.com/kathiriya/shots",
      leftClass: "left-[63px]",
    },
    {
      text: "Be",
      href: "https://www.behance.net/dharakathiriya",
      leftClass: "left-[130px]",
    },
    {
      text: "Git",
      href: "https://github.com/dhararedi",
      leftClass: "left-[200px]",
    },
    {
      text: "Xing",
      href: "https://www.xing.com/profile/Dhara_Kathiriya043116",
      leftClass: "left-72",
    },
  ];

  return (
    <div className="w-full relative">
      <div className="flex justify-between items-start w-full">
        <div className="flex-1 max-w-[1069px]">
          <div className="relative w-[291px] h-14 mb-[104px]">
            <img
              className="absolute w-[291px] h-[33px] top-[23px] left-0"
              alt="Heading bottom line"
              src="https://c.animaapp.com/me9qhg3cktE7gc/img/heading-bottom-line.svg"
            />
            <div className="absolute w-[275px] top-0 left-3.5 [font-family:'Inter',Helvetica] font-semibold text-black text-[40px] tracking-[0] leading-[normal]">
              👋 Hey there,
            </div>
          </div>

          <div className="flex items-start gap-[190px] mb-[108px]">
            <div className="w-[155px] h-[155px]">
              <div className="relative w-[163px] h-[163px] -top-1 -left-1 bg-[url(https://c.animaapp.com/me9qhg3cktE7gc/img/mask-group.png)] bg-[100%_100%]">
                <img
                  className="absolute w-[163px] h-[163px] top-0 left-0"
                  alt="Ellipse"
                  src="https://c.animaapp.com/me9qhg3cktE7gc/img/ellipse-1.svg"
                />
              </div>
            </div>

            <div className="w-[151px] h-[72px]">
              <div className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] whitespace-nowrap text-black [font-style:var(--heading-h4-font-style)]">
                About me
              </div>
            </div>
          </div>

          <div className="flex items-start gap-8 ml-[227px]">
            <Button className="w-[154px] h-[46px] px-5 py-2.5 rounded-[60px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] hover:opacity-90 h-auto">
              <ArrowUpRightIcon className="w-[42px] h-[42px] text-white" />
            </Button>

            <Button
              variant="outline"
              className="px-6 py-3 rounded-3xl border-2 border-[#030711] bg-transparent hover:bg-gray-50 h-auto"
            >
              <span className="[font-family:'Inter',Helvetica] font-semibold text-dard text-lg text-center tracking-[0] leading-[normal]">
                My Portfolio
              </span>
            </Button>
          </div>
        </div>

        <div className="w-[458px] h-[246px] flex-shrink-0">
          <div className="w-[72px] h-[78px] mb-[79px] ml-0.5 bg-[url(https://c.animaapp.com/me9qhg3cktE7gc/img/1-3.png)] bg-cover bg-[50%_50%]" />

          <div className="w-[460px] h-[167px] ml-0">
            <div className="w-[454px] h-[167px] ml-1.5 mb-[61px]">
              <div className="w-[308px] [font-family:'Sora',Helvetica] font-bold text-black text-[26px] tracking-[1.00px] leading-[72px] whitespace-nowrap">
                Let&#39;s connect
              </div>
            </div>

            <div className="relative w-[330px] h-[42px]">
              {socialLinks.map((link, index) => (
                <div
                  key={index}
                  className={`absolute w-[42px] h-[42px] top-0 ${link.leftClass}`}
                >
                  <a
                    className="absolute top-[9px] text-[#494949] [font-family:'Unbounded',Helvetica] font-medium text-[22px] text-center tracking-[0] leading-[normal] underline"
                    style={{
                      left:
                        link.text === "in"
                          ? "9px"
                          : link.text === "Dri"
                            ? "2px"
                            : link.text === "Be"
                              ? "7px"
                              : link.text === "Git"
                                ? "3px"
                                : "-10px",
                    }}
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.text}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
