import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full relative">
      <Card className="border-none bg-transparent shadow-none">
        <CardContent className="p-0">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
            {/* Left side - My Manifest */}
            <div className="relative flex-shrink-0">
              {/* Background blur effects */}
              <div className="relative w-[386px] h-[342px]">
                <div className="absolute w-[332px] h-[342px] top-0 left-[54px]">
                  <div className="relative h-[342px]">
                    <div className="absolute w-[184px] h-[184px] top-0 left-0 bg-[#eb59394c] rounded-[92px] blur-[112px]" />
                    <div className="absolute w-[184px] h-[184px] top-0 left-[148px] bg-[#eb99394c] rounded-[92px] blur-[112px]" />
                    <div className="absolute w-[184px] h-[184px] top-[158px] left-14 bg-[#ebb9394c] rounded-[92px] blur-[112px]" />
                  </div>
                </div>

                {/* My Manifest text */}
                <div className="absolute w-[329px] h-[106px] top-[91px] left-0">
                  <div className="absolute w-[333px] h-[88px] top-0 left-0">
                    <div className="relative w-[330px] h-[89px] -top-px -left-px">
                      <div className="absolute top-0 left-0 [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)_1] [-webkit-background-clip:text] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-transparent text-[66px] tracking-[0] leading-[normal]">
                        My Manifest
                      </div>
                      <div className="absolute top-px left-1 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Yaldevi_Colombo-Bold',Helvetica] font-bold text-transparent text-[66px] tracking-[0] leading-[normal]">
                        My Manifest
                      </div>
                    </div>
                  </div>
                  <div className="absolute w-[54px] h-[9px] top-[97px] left-0 bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)]" />
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="flex-1 space-y-6">
              <Separator className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

              <div className="space-y-6 pt-8">
                <h2 className="bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] font-bold text-transparent text-[32px] tracking-[0] leading-[normal]">
                  My values are written in my DNA and Work..
                </h2>

                <p className="max-w-[913px] bg-[linear-gradient(90deg,rgba(185,106,225,1)_1%,rgba(255,110,96,1)_51%,rgba(253,177,72,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-2xl tracking-[0] leading-[normal]">
                  As a UX/UI Designer, I commit to crafting meaningful and
                  intuitive digital experiences that empower users, simplify
                  complex processes, and drive business goals. My work bridges
                  the gap between functionality and aesthetics, ensuring that
                  every product not only looks beautiful but also feels seamless
                  to use.
                </p>
              </div>

              <Separator className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
