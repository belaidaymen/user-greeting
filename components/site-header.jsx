import Link from "next/link";
import { p1d059d80, p34092900, p3a594cc0 } from "@/components/icons";

/**
 * Site header — a pixel-for-pixel copy of the original landing page header
 * (142px tall, white, absolute at the top of the page frame). The only
 * additions: nav items are real <Link>s and the yellow active underline
 * follows the `active` prop ("home" | "about").
 */
export default function SiteHeader({ active = "home" }) {
  return (
    <div
      className="absolute bg-white h-[142px] left-[-15px] right-[-15px] top-0"
      data-name="Header"
    >
      {/* Link → logo.png */}
      <div
        className="absolute aspect-[217/37] left-[4.02%] right-[80.19%] top-[21px]"
        data-name="Link → logo.png"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            alt=""
            className="absolute left-0 max-w-none size-full top-0"
            src="/user-greeting/assets/54e5a5aa76ca9b7e21f4c1b327f2c7ad19c82ac9-D-rEEsFZ.png"
          />
        </div>
      </div>

      {/* Nav → List */}
      <div
        className="absolute h-[49px] left-[9.12%] right-[50.07%] top-[72px]"
        data-name="Nav → List"
      >
        {/* Contact */}
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[515.5px] not-italic text-[#737578] text-[14px] text-center top-[24px] uppercase w-[64.287px]">
          <p className="leading-[21px]">Contact</p>
        </div>
        {/* Blog */}
        <div
          className="absolute h-[49px] left-[404.74px] top-0 w-[64.63px]"
          data-name="Item → Link"
        >
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%+0.16px)] not-italic text-[#737578] text-[14px] text-center top-[24px] uppercase w-[36.941px]">
            <p className="leading-[21px]">Blog</p>
          </div>
          <NavArrow left="44.09px" />
        </div>
        {/* Features */}
        <div
          className="absolute h-[49px] left-[309.16px] top-0 w-[95.58px]"
          data-name="Item → Link"
        >
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%+0.15px)] not-italic text-[#737578] text-[14px] text-center top-[24px] uppercase w-[67.884px]">
            <p className="leading-[21px]">Features</p>
          </div>
          <NavArrow left="75.05px" />
        </div>
        {/* Find a Used Car */}
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[237.75px] not-italic text-[#737578] text-[14px] text-center top-[24px] uppercase w-[115.578px]">
          <p className="leading-[21px]">Find a Used Car</p>
        </div>
        {/* About Us */}
        <div
          className="absolute h-[49px] left-[69.61px] top-0 w-[96.34px]"
          data-name="Item → Link"
        >
          {active === "about" && (
            <div
              className="absolute bg-[#fff229] h-[14px] left-[2.5%] right-[2.5%] top-[calc(50%+7px)]"
              data-name="Background"
            />
          )}
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%+0.15px)] not-italic text-[#383a3e] text-[14px] text-center top-[24px] uppercase w-[68.645px]">
            <Link href="/about" className="leading-[21px]">
              About Us
            </Link>
          </div>
          <NavArrow left="75.82px" />
        </div>
        {/* Home */}
        <div
          className="absolute h-[49px] left-0 top-0 w-[69.61px]"
          data-name="Item → Link"
        >
          {active === "home" && (
            <div
              className="-translate-y-1/2 absolute bg-[#fff229] h-[14px] left-[2.5%] right-[2.5%] top-[calc(50%+7px)]"
              data-name="Background"
            />
          )}
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%+0.16px)] not-italic text-[#383a3e] text-[14px] text-center top-[24px] uppercase w-[41.937px]">
            <Link href="/" className="leading-[21px]">
              Home
            </Link>
          </div>
        </div>
      </div>

      {/* Search box */}
      <div
        className="absolute bg-[#f5f5f5] h-[40px] left-[71.52%] right-[25.57%] top-[21px]"
        data-name="Background"
      >
        <div className="-translate-x-1/2 absolute flex h-[13px] items-center justify-center left-[calc(50%-0.01px)] top-[14px] w-[12.61px]">
          <div className="-scale-y-100 flex-none">
            <div className="h-[13px] relative w-[12.61px]" data-name="Icon">
              <svg
                className="absolute block inset-0 size-full"
                fill="none"
                height="13"
                preserveAspectRatio="none"
                viewBox="0 0 12.61 13"
                width="12.61"
              >
                <g id="Icon">
                  <path d={p1d059d80} fill="#383A3E" id="Vector" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[34.19px] justify-center leading-[0] left-[74.94%] not-italic right-[20.04%] text-[#737578] text-[14px] top-[40.9px]">
        <p className="leading-[18.2px] mb-0">Boston</p>
        <p className="font-['Ubuntu:Bold',sans-serif] leading-[18.2px] text-[#383a3e] uppercase">
          9 EAST ST.
        </p>
      </div>

      {/* Call us today */}
      <div className="absolute h-[40px] left-[83.5%] right-[5.98%] top-[21px]" data-name="Link">
        <div className="absolute bg-[#fff229] right-[104.56px] size-[40px] top-0" data-name="Background">
          <div className="-translate-x-1/2 absolute flex h-[12.99px] items-center justify-center left-[calc(50%-0.01px)] top-[14.01px] w-[12.6px]">
            <div className="-scale-y-100 flex-none">
              <div className="h-[12.99px] relative w-[12.6px]" data-name="Icon">
                <svg
                  className="absolute block inset-0 size-full"
                  fill="none"
                  height="12.9897"
                  preserveAspectRatio="none"
                  viewBox="0 0 12.6075 12.9897"
                  width="12.6075"
                >
                  <g id="Icon">
                    <path d={p3a594cc0} fill="#383A3E" id="Vector" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[34.19px] justify-center leading-[0] not-italic right-[97.56px] text-[#737578] text-[14px] top-[19.9px] translate-x-full w-[97.76px]">
          <p className="leading-[18.2px] mb-0">Call us today</p>
          <p className="font-['Ubuntu:Bold',sans-serif] leading-[18.2px] text-[#383a3e] uppercase">
            1 800 123 4567
          </p>
        </div>
      </div>
    </div>
  );
}

function NavArrow({ left }) {
  return (
    <div
      className="absolute flex h-[16px] items-center justify-center top-[16px] w-[6.53px]"
      style={{ left }}
    >
      <div className="-scale-y-100 flex-none">
        <div className="h-[16px] relative w-[6.53px]" data-name="Icon">
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            height="32"
            preserveAspectRatio="none"
            viewBox="0 0 32 32"
            width="32"
          >
            <g id="Icon" opacity="0">
              <path d={p34092900} fill="#737578" id="Vector" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
