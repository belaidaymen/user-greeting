import Link from "next/link";
import { p10fcf00, p310df280, p31782100, p5765bc0 } from "@/components/icons";

/**
 * Site footer — a pixel-for-pixel copy of the original landing page footer
 * (538.02px tall, dark #383a3e). Rendered in normal flow at the bottom of a
 * page (the original is absolutely positioned at the bottom of the landing
 * page's fixed-height frame). "About Us" is a real <Link>.
 */
export default function SiteFooter() {
  return (
    <div
      className="relative bg-[#383a3e] h-[538.02px] left-0 right-0"
      data-name="Footer - page_content_wrap"
    >
      {/* Aside: Hours */}
      <div
        className="absolute h-[215.45px] left-[172.5px] right-[829.17px] top-[103.59px]"
        data-name="Aside"
      >
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Bold',sans-serif] h-[31.19px] justify-center leading-[0] left-0 not-italic right-[274.97px] text-[24px] text-white top-[15.6px]">
          <p className="leading-[31.19px]">Hours</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic right-[158.86px] text-[#a6a6a6] text-[14px] top-[64.79px]">
          <p className="whitespace-pre-wrap">
            <span className="leading-[24.36px]">{"Weekdays    "}</span>
            <span className="leading-[24.36px] text-white">9:30am – 7:00pm</span>
          </p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic right-[152.21px] text-[#a6a6a6] text-[14px] top-[91.94px]">
          <p className="whitespace-pre-wrap">
            <span className="leading-[24.36px]">{"Saturday      "}</span>
            <span className="leading-[24.36px] text-white">10:00am – 6:00pm</span>
          </p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic right-[224.93px] text-[#a6a6a6] text-[14px] top-[119.1px]">
          <p className="whitespace-pre-wrap">
            <span className="leading-[24.36px]">{"Sunday         "}</span>
            <span className="leading-[24.36px] text-white">Closed</span>
          </p>
        </div>
        {/* Social links */}
        <SocialSquare left="0">
          <SocialIcon box="14px" svgWidth="14" svgHeight="14" path={p10fcf00} />
        </SocialSquare>
        <SocialSquare left="50px">
          <SocialIcon box="12px" svgWidth="12" svgHeight="14" path={p31782100} />
        </SocialSquare>
        <SocialSquare left="100px">
          <SocialIcon box="8px" svgWidth="8" svgHeight="14" path={p310df280} />
        </SocialSquare>
      </div>

      {/* Aside: Link */}
      <div
        className="absolute h-[174.58px] left-[515.83px] right-[485.84px] top-[103.59px]"
        data-name="Aside"
      >
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Bold',sans-serif] h-[31.19px] justify-center leading-[0] left-0 not-italic right-[294.51px] text-[24px] text-white top-[15.6px]">
          <p className="leading-[31.19px]">Link</p>
        </div>
        <div className="absolute h-[121.8px] left-0 right-[30px] top-[52.79px]" data-name="List">
          <FooterLink href="/about" top="0px" textWidth="58.94px">
            About Us
          </FooterLink>
          <FooterLink top="24.36px" textWidth="98.051px">
            Find a Used Car
          </FooterLink>
          <FooterLink top="48.71px" textWidth="52.49px">
            Services
          </FooterLink>
          <FooterLink top="73.07px" textWidth="29.566px">
            Blog
          </FooterLink>
          <FooterLink top="97.43px" textWidth="50.193px">
            Contact
          </FooterLink>
        </div>
      </div>

      {/* Aside: Newsletter */}
      <div
        className="[word-break:break-word] absolute h-[139.86px] leading-[0] left-[859.16px] not-italic right-[142.51px] top-[103.59px]"
        data-name="Aside"
      >
        <div className="-translate-y-1/2 absolute flex flex-col font-['Ubuntu:Bold',sans-serif] h-[31.19px] justify-center left-0 right-[213.89px] text-[24px] text-white top-[15.6px]">
          <p className="leading-[31.19px]">Newsletter</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[64.71px] justify-center left-0 right-[51.06px] text-[#a6a6a6] text-[14px] top-[89.15px]">
          <p className="leading-[24.36px] mb-0">By subscribing to our company newsletter you</p>
          <p className="leading-[24.36px] mb-0">will always be up-to-date on our latest</p>
          <p className="leading-[24.36px]">promotions, deals and vehicle inventory!</p>
        </div>
      </div>

      {/* footer_widgets_wrap */}
      <div
        className="absolute bg-[#333438] h-[129.38px] left-0 overflow-clip right-0 top-[408.64px]"
        data-name="footer_widgets_wrap"
      >
        <div
          className="-translate-x-1/2 absolute h-[37px] left-[calc(50%-391.5px)] top-[46.19px] w-[217px]"
          data-name="Link → img"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt=""
              className="absolute left-0 max-w-none size-full top-0"
              src="/user-greeting/assets/3a61c6307b499adc5fad994fe49688687a3536b5-Bt_R8ozZ.png"
            />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%-104.03px)] not-italic text-[14px] text-center text-white top-[64.19px] w-[273.936px]">
          <p>
            <span className="leading-[24.36px]">{"AncoraThemes "}</span>
            <span className="leading-[24.36px] text-[#737578]">© 2026. All Rights Reserved</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function SocialSquare({ left, children }) {
  return (
    <div
      className="absolute bg-[#3e4145] overflow-clip size-[42px] top-[152.46px]"
      style={{ left }}
      data-name="Link"
    >
      {children}
    </div>
  );
}

function SocialIcon({ box, svgWidth, svgHeight, path }) {
  return (
    <div
      className="-translate-x-1/2 absolute flex h-[14px] items-center justify-center left-1/2 top-[14px]"
      style={{ width: box }}
    >
      <div className="-scale-y-100 flex-none">
        <div className="h-[14px] relative" style={{ width: box }} data-name="Icon">
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            height={svgHeight}
            preserveAspectRatio="none"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            width={svgWidth}
          >
            <g id="Icon">
              <path d={path} fill="white" id="Vector" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function FooterLink({ href, top, textWidth, children }) {
  return (
    <div
      className="absolute h-[24.36px] left-[14px] right-0"
      style={{ top }}
      data-name="Item"
    >
      <div
        className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic text-[#737578] text-[14px] top-[12px]"
        style={{ width: textWidth }}
      >
        {href ? (
          <Link href={href} className="leading-[24.36px]">
            {children}
          </Link>
        ) : (
          <p className="leading-[24.36px]">{children}</p>
        )}
      </div>
      <div className="absolute flex h-[14px] items-center justify-center left-[-16.8px] top-[5px] w-[5px]">
        <div className="-scale-y-100 flex-none">
          <div className="h-[14px] relative w-[5px]" data-name="Icon">
            <svg
              className="absolute block inset-0 size-full"
              fill="none"
              height="14"
              preserveAspectRatio="none"
              viewBox="0 0 5 14"
              width="5"
            >
              <g id="Icon">
                <path d={p5765bc0} fill="#737578" id="Vector" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
