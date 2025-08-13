import React from "react";

const navigationItems = [
  {
    label: "About",
    className:
      "[font-family:'Unbounded',Helvetica] font-medium text-[22px] tracking-[0] leading-[normal] text-black",
  },
  {
    label: "Work",
    className:
      "[font-family:'Unbounded',Helvetica] font-normal text-grey-color text-[22px] tracking-[0] leading-[normal]",
  },
  {
    label: "Contact",
    className:
      "[font-family:'Unbounded',Helvetica] text-grey-color text-[22px] leading-[normal] font-normal tracking-[0]",
  },
];

export const NavigationSection = (): JSX.Element => {
  return (
    <header className="w-full h-[234px] relative bg-transparent">
      <div className="flex justify-between items-start w-full h-full px-[142px]">
        <div className="flex items-start mt-0">
          <div className="relative w-[287px] h-[234px]">
            <div className="absolute w-[233px] h-[234px] top-0 left-0">
              <img
                className="absolute w-[89px] h-[106px] top-[33px] left-11"
                alt="Group copy"
                src="https://c.animaapp.com/me9qhg3cktE7gc/img/group-4-copy.png"
              />
            </div>

            <div className="absolute w-[162px] top-[84px] left-[125px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] font-bold text-transparent text-base tracking-[1.00px] leading-[72px] whitespace-nowrap">
              athiriya
            </div>

            <div className="absolute w-[131px] top-[65px] left-[125px] [font-family:'Sora',Helvetica] font-bold text-black text-base tracking-[1.00px] leading-[72px] whitespace-nowrap">
              DHARA
            </div>
          </div>
        </div>

        <nav className="flex flex-col items-end gap-[47px] mt-[62px]">
          <div className={navigationItems[0].className}>
            {navigationItems[0].label}
          </div>

          <div className="relative">
            <div className={navigationItems[1].className}>
              {navigationItems[1].label}
            </div>
            <img
              className="absolute w-[71px] h-[27px] top-0 left-0"
              alt="Mask group"
            />
          </div>

          <div className={navigationItems[2].className}>
            {navigationItems[2].label}
          </div>
        </nav>
      </div>
    </header>
  );
};
