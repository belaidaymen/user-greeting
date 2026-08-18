import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { p1d059d80, p3a0ee3d0, p3a594cc0, p5765bc0 } from "@/components/icons";

/**
 * About Us page — built with the exact design language of the original
 * landing page: 1360px fixed frame, Ubuntu typography, #fff229 yellow
 * accent, #383a3e dark, #f5f5f5 section bands and the original header /
 * footer chrome (see components/site-header.jsx & site-footer.jsx).
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen w-full overflow-x-auto bg-white">
      <div className="relative" style={{ minWidth: "1360px" }}>
        <SiteHeader active="about" />
        <main className="relative pt-[142px]">
          <TitleBand />
          <StorySection />
          <StatsSection />
          <ValuesSection />
          <CtaSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page title band                                                     */
/* ------------------------------------------------------------------ */
function TitleBand() {
  return (
    <section
      className="relative bg-[#f5f5f5] h-[300px]"
      data-name="About - Page Title"
    >
      <div className="-translate-y-1/2 absolute flex flex-col font-['Ubuntu:Bold_Italic',sans-serif] h-[66.73px] italic justify-center leading-[0] left-[509.36px] right-[509.03px] text-[#383a3e] text-[51.3px] text-center top-[105px] uppercase">
        <p>
          <span className="leading-[66.73px]">{"About "}</span>
          <span className="[word-break:break-word] font-['Ubuntu:Light_Italic',sans-serif] italic leading-[66.73px]">
            Us
          </span>
        </p>
      </div>
      <div
        className="absolute bg-[#fff229] h-[8px] left-[calc(50%-45px)] top-[172px] w-[90px]"
        data-name="Background"
      />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[calc(50%-66px)] not-italic text-[#737578] text-[14px] text-center top-[216px] uppercase w-[132px]">
        <p className="leading-[21px]">
          <Link href="/" className="text-[#383a3e]">
            Home
          </Link>
          {" / About Us"}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Our story                                                           */
/* ------------------------------------------------------------------ */
function StorySection() {
  return (
    <section className="relative bg-white h-[600px]" data-name="About - Our Story">
      {/* Heading */}
      <div className="absolute h-[63.57px] left-[172.5px] top-[92px] w-[470px]" data-name="Heading 2">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Bold_Italic',sans-serif] h-[63.57px] italic justify-center leading-[0] left-0 not-italic text-[#383a3e] text-[36px] top-[31.78px] uppercase w-[470px]">
          <p>
            <span className="leading-[63.57px]">{"Welcome To "}</span>
            <span className="[word-break:break-word] font-['Ubuntu:Light_Italic',sans-serif] italic leading-[63.57px]">
              BudgetCars
            </span>
          </p>
        </div>
        <div
          className="absolute bg-[#fff229] h-[14px] left-0 top-[calc(100%+10px)] w-[110px]"
          data-name="Background"
        />
      </div>

      {/* Story text */}
      <div
        className="[word-break:break-word] absolute font-['Ubuntu:Regular',sans-serif] h-[270px] leading-[0] left-[172.5px] not-italic right-[688.5px] text-[#737578] text-[14px] top-[214px]"
        data-name="Text"
      >
        <p className="leading-[24.36px] mb-0">
          BudgetCars has been Boston&apos;s trusted used car dealership since
          2012. What started as a small family lot on 9 East St. has grown into
          one of the region&apos;s most respected names in pre-owned vehicles.
        </p>
        <p className="leading-[24.36px] mb-0">
          Every car in our inventory passes a rigorous 120-point inspection by
          our certified mechanics, so you can drive away with total peace of
          mind — and a warranty that has your back.
        </p>
        <p className="leading-[24.36px] mb-0">
          We believe buying a used car should be transparent, fair and even
          enjoyable. No hidden fees, no pressure — just honest cars at honest
          prices.
        </p>
        <p className="leading-[24.36px]">That&apos;s the BudgetCars promise.</p>
      </div>

      {/* Feature list */}
      <div
        className="absolute h-[102px] left-[172.5px] top-[504px] w-[470px]"
        data-name="List"
      >
        <StoryFeature top="0px" textWidth="274px">
          Certified pre-owned vehicles
        </StoryFeature>
        <StoryFeature top="26px" textWidth="222px">
          Flexible financing options
        </StoryFeature>
        <StoryFeature top="52px" textWidth="204px">
          Nationwide delivery
        </StoryFeature>
      </div>

      {/* Image */}
      <div
        className="absolute h-[440px] left-[667.5px] right-[172.5px] top-[80px]"
        data-name="Container"
      >
        <div
          className="absolute bg-white inset-0 shadow-[0px_3px_65.36px_10.64px_rgba(52,54,57,0.06)]"
          data-name="Image:shadow"
        />
        <div className="absolute bg-white inset-[16px] overflow-clip">
          <img
            alt="BudgetCars dealership"
            className="absolute h-full left-0 max-w-none top-0 w-full"
            src="/user-greeting/assets/ba71d01f62b981d4fe5ffd9a7da46f48ea4eee71-DQzP0P9h.png"
          />
        </div>
        <div
          className="absolute bg-[#fff229] bottom-[46px] h-[40px] left-[46px] size-[40px] w-[40px]"
          data-name="Badge"
        >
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
      </div>
    </section>
  );
}

function StoryFeature({ top, textWidth, children }) {
  return (
    <div
      className="absolute flex h-[24.36px] items-center left-0"
      style={{ top }}
      data-name="Item"
    >
      <div className="flex h-[14px] items-center justify-center w-[5px]">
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
                <path d={p5765bc0} fill="#606165" id="Vector" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div
        className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[#606165] text-[14px] top-[12px] uppercase"
        style={{ width: textWidth }}
      >
        <p className="leading-[24.36px]">{children}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats band                                                          */
/* ------------------------------------------------------------------ */
function StatsSection() {
  return (
    <section
      className="relative bg-[#383a3e] h-[280px]"
      data-name="About - Stats"
    >
      <Stat left="172.5px" width="260px" value="12" suffix="+" label="Years of Experience" />
      <Stat left="417.5px" width="260px" value="8 500" suffix="+" label="Cars Sold" />
      <Stat left="662.5px" width="260px" value="98" suffix="%" label="Happy Customers" />
      <Stat left="907.5px" width="260px" value="25" suffix="+" label="Industry Awards" />
    </section>
  );
}

function Stat({ left, width, value, suffix, label }) {
  return (
    <div
      className="absolute h-[150px] top-[65px]"
      style={{ left, width }}
      data-name="Stat"
    >
      <div className="[word-break:break-word] absolute font-['Ubuntu:Bold_Italic',sans-serif] h-[80px] italic leading-[0] left-0 right-0 text-center text-white text-[60px] top-0 uppercase">
        <p className="leading-[80px]">
          {value}
          <span className="text-[#fff229]">{suffix}</span>
        </p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic right-0 text-[#a6a6a6] text-[14px] text-center top-[96px] uppercase">
        <p className="leading-[24.36px]">{label}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */
function ValuesSection() {
  return (
    <section
      className="relative bg-[#f5f5f5] h-[560px]"
      data-name="About - Why Choose Us"
    >
      <div className="-translate-y-1/2 absolute flex flex-col font-['Ubuntu:Bold_Italic',sans-serif] h-[66.73px] italic justify-center leading-[0] left-[509.36px] right-[509.03px] text-[#383a3e] text-[51.3px] text-center top-[70px] uppercase">
        <p>
          <span className="leading-[66.73px]">{"Why Choose "}</span>
          <span className="[word-break:break-word] font-['Ubuntu:Light_Italic',sans-serif] italic leading-[66.73px]">
            Us
          </span>
        </p>
      </div>
      <div
        className="absolute bg-[#fff229] h-[8px] left-[calc(50%-45px)] top-[137px] w-[90px]"
        data-name="Background"
      />

      <ValueCard
        left="172.5px"
        icon={p3a0ee3d0}
        title="Wide Selection"
        text="Over 300 hand-picked used cars, trucks and SUVs in stock — from budget hatchbacks to premium sedans, all under one roof."
      />
      <ValueCard
        left="519px"
        icon={p1d059d80}
        title="120-Point Inspection"
        text="Every vehicle is checked by our certified mechanics before it hits the lot, so quality is guaranteed before you even take a test drive."
      />
      <ValueCard
        left="865.5px"
        icon={p3a594cc0}
        title="Support For Life"
        text="Our team stays with you after the sale — service plans, financing help and honest advice, whenever you need it."
      />
    </section>
  );
}

function ValueCard({ left, icon, title, text }) {
  return (
    <div
      className="absolute bg-white h-[300px] top-[190px] w-[322px]"
      style={{ left }}
      data-name="Card"
    >
      <div
        className="absolute bg-[#fff229] h-[46px] left-[30px] overflow-clip top-[35px] w-[46px]"
        data-name="Icon"
      >
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[18px] items-center justify-center left-1/2 top-1/2 w-[20px]">
          <div className="-scale-y-100 flex-none">
            <div className="h-[18px] relative w-[20px]" data-name="Icon">
              <svg
                className="absolute block inset-0 size-full"
                fill="none"
                height="18"
                preserveAspectRatio="none"
                viewBox="0 0 20 18"
                width="20"
              >
                <g id="Icon">
                  <path d={icon} fill="#383A3E" id="Vector" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Bold',sans-serif] h-[31.19px] justify-center leading-[0] left-[30px] not-italic text-[#383a3e] text-[24px] top-[126px] uppercase w-[262px]">
        <p className="leading-[31.19px]">{title}</p>
      </div>
      <div
        className="absolute bg-[#fff229] h-[8px] left-[30px] top-[152px] w-[64px]"
        data-name="Background"
      />
      <div
        className="[word-break:break-word] absolute font-['Ubuntu:Regular',sans-serif] h-[100px] leading-[0] left-[30px] not-italic right-[30px] text-[#737578] text-[14px] top-[182px]"
        data-name="Text"
      >
        <p className="leading-[24.36px]">{text}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CTA banner (original "Quality Cars At Very" band)                   */
/* ------------------------------------------------------------------ */
function CtaSection() {
  return (
    <section
      className="relative bg-[#3a4046] h-[548.77px] overflow-clip"
      data-name="About - CTA"
    >
      <div aria-hidden={true} className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#3a4046] inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute h-full left-[-1.88%] max-w-none top-0 w-[103.76%]"
            src="/user-greeting/assets/568346d78f6ac26d5331005529f48bf22d2f283c-CTCg1Poy.png"
          />
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Light_Italic',sans-serif] h-[30.47px] italic justify-center leading-[0] left-[25.11%] right-[53.33%] text-[33.9px] text-right text-white top-[124.85px]">
        <p className="leading-[30.47px]">Quality Cars At Very</p>
      </div>
      <div
        className="[word-break:break-word] absolute font-['Ubuntu:Bold_Italic',sans-serif] h-[129.03px] italic leading-[0] left-[3.12%] right-[53.12%] text-[71.7px] text-right top-[140.08px] uppercase"
        data-name="Heading 3"
      >
        <div className="-translate-y-1/2 absolute flex flex-col h-[64.52px] justify-center left-[98.56px] right-[20.62px] text-white top-[32.26px]">
          <p className="leading-[64.52px]">REASONABLE</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col h-[64.52px] justify-center left-[297.3px] right-[47.2px] text-[#fff229] top-[96.77px]">
          <p className="leading-[64.52px]">PRICES</p>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Regular',sans-serif] h-[40.36px] justify-center leading-[0] left-[25.83%] not-italic right-[57.27%] text-[14px] text-right text-white top-[349.29px]">
        <p className="leading-[24.36px] mb-0">Discover a Car Dealership that cares</p>
        <p className="leading-[24.36px]">about our customers</p>
      </div>
      <Link
        href="/"
        className="absolute bg-gradient-to-r from-1/2 from-white h-[47.17px] left-[31.62%] overflow-clip right-[57.29%] to-1/2 to-[#fff229] top-[392.02px]"
        data-name="Link"
      >
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Ubuntu:Medium',sans-serif] h-[13px] justify-center leading-[0] not-italic right-[41.69px] text-[#383a3e] text-[12px] text-right top-[23.51px] uppercase w-[65.58px]">
          <p className="leading-[18px]">Test Drive</p>
        </div>
      </Link>
    </section>
  );
}
