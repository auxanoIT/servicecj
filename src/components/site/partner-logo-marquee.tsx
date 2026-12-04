"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import styles from "./partner-logo-marquee.module.css";

const partnerLogos = [
  { src: "/images/partners/amcrest_logo.png.png", alt: "Amcrest" },
  {
    src: "/images/partners/cambium_networks_icon.png.png",
    alt: "Cambium Networks",
  },
  { src: "/images/partners/canon_anz_icon.jpeg.png", alt: "Canon" },
  {
    src: "/images/partners/centurion_health_icon.png.png",
    alt: "Centurion Health",
  },
  { src: "/images/partners/d-link_usa_icon.png.png", alt: "D-Link" },
  {
    src: "/images/partners/dahua_technology_icon.jpeg.png",
    alt: "Dahua Technology",
  },
  {
    src: "/images/partners/exceltelecominc_icon.jpeg.png",
    alt: "Excel Telecom",
  },
  { src: "/images/partners/fortigate-awscom_logo.svg.png", alt: "Fortigate" },
  {
    src: "/images/partners/Icon.jpeg (1).svg",
    alt: "Client and partner logo",
  },
  {
    src: "/images/partners/Icon.jpeg (2).png",
    alt: "Client and partner logo",
  },
  {
    src: "/images/partners/Icon.jpeg (3).png",
    alt: "Client and partner logo",
  },
  {
    src: "/images/partners/Icon.jpeg (4).png",
    alt: "Client and partner logo",
  },
  {
    src: "/images/partners/Icon.jpeg.png",
    alt: "Client and partner logo",
  },
  {
    src: "/images/partners/Icon.png.png",
    alt: "Client and partner logo",
  },
  { src: "/images/partners/kaspersky_icon.jpeg.png", alt: "Kaspersky" },
  {
    src: "/images/partners/key_king_mobile_locksmith_icon.png.png",
    alt: "Key King Mobile Locksmith",
  },
  {
    src: "/images/partners/matrix_professional_haircare__color_icon.png.png",
    alt: "Matrix Professional Haircare",
  },
  { src: "/images/partners/mavialarm_logo.png.png", alt: "Mavi Alarm" },
  { src: "/images/partners/panasonic_usa_icon.jpeg.png", alt: "Panasonic" },
  {
    src: "/images/partners/sharp_healthcare_logo.png.png",
    alt: "Sharp Healthcare",
  },
  { src: "/images/partners/toshiba_icon.jpeg.png", alt: "Toshiba" },
  { src: "/images/partners/vmware_icon.jpeg.svg", alt: "VMware" },
];

const marqueeLogos = [...partnerLogos, ...partnerLogos];

export function PartnerLogoMarquee({ staticDisplay = false }: { staticDisplay?: boolean }) {
  const mobileScrollerRef = useRef<HTMLDivElement | null>(null);
  const [activePage, setActivePage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const syncMobileScrollState = useCallback(() => {
    const scroller = mobileScrollerRef.current;

    if (!scroller) {
      return;
    }

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
    const nextPageCount = Math.max(
      1,
      Math.ceil(scroller.scrollWidth / scroller.clientWidth),
    );
    const nextActivePage =
      maxScrollLeft > 0
        ? Math.round(
            (scroller.scrollLeft / maxScrollLeft) * (nextPageCount - 1),
          )
        : 0;

    setPageCount(nextPageCount);
    setActivePage(nextActivePage);
  }, []);

  useEffect(() => {
    const scroller = mobileScrollerRef.current;

    if (!scroller) {
      return;
    }

    syncMobileScrollState();

    const observer = new ResizeObserver(syncMobileScrollState);
    observer.observe(scroller);
    scroller.addEventListener("scroll", syncMobileScrollState, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", syncMobileScrollState);
    };
  }, [syncMobileScrollState]);

  function goToMobilePage(pageIndex: number) {
    const scroller = mobileScrollerRef.current;

    if (!scroller || pageCount <= 1) {
      return;
    }

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;

    scroller.scrollTo({
      left: (maxScrollLeft / (pageCount - 1)) * pageIndex,
      behavior: "smooth",
    });
  }

  if (staticDisplay) return (
    <section className="bg-white py-14 text-[#08234a] sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Trusted by Clients and Partners</h2>
          <p className="mt-4 text-base sm:text-lg">Supporting the infrastructure behind critical operations.</p>
        </div>
        <div className="mt-10 grid grid-cols-3 items-center gap-6 sm:grid-cols-6 sm:gap-8" aria-label="Service Centre client and partner logos">
          {partnerLogos.map(logo => <div key={logo.src} className="relative h-14"><Image src={logo.src} alt={logo.alt} fill className="object-contain grayscale" sizes="(max-width: 639px) 80px, 140px" /></div>)}
        </div>
      </div>
    </section>
  );

  return (
    <section className="overflow-hidden border-y border-[#dce5ef] bg-white py-10 text-[#08234a] sm:py-12">
      <div className="container-page">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-balance text-[2rem] font-medium leading-tight tracking-[-0.035em] sm:text-[2.7rem] lg:text-[3.25rem]">
            Trusted by Clients and Partners
          </h2>
          <p className="mt-3 text-lg leading-7 text-[#41536c] sm:text-[1.35rem]">
            Supporting the infrastructure behind critical operations.
          </p>
        </div>
      </div>

      <div className={`${styles.viewport} relative mt-9 hidden h-24 overflow-hidden sm:mt-11 sm:block`}>
        <div
          className={`${styles.marquee} flex h-full w-max items-center gap-12 px-6 sm:gap-20 sm:px-10`}
          aria-label="Service Centre client and partner logos"
        >
          {marqueeLogos.map((logo, index) => (
            <div
              key={`${logo.src}-${index}`}
              className="group mt-7 flex h-14 w-[7.5rem] shrink-0 items-center justify-center sm:w-[9rem]"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={200}
                height={144}
                className="max-h-18 w-auto max-w-[7.5rem] object-contain grayscale transition duration-300 group-hover:grayscale-0 sm:max-h-19 sm:max-w-[15rem]"
                sizes="(min-width: 640px) 13rem, 15rem"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="container-page mt-9 sm:hidden">
        <div>
          <div
            ref={mobileScrollerRef}
            className={`${styles.scroller} flex cursor-grab snap-x snap-mandatory gap-9 overflow-x-auto scroll-smooth px-1 active:cursor-grabbing`}
            aria-label="Service Centre client and partner logos"
          >
            {partnerLogos.map((logo) => (
              <div
                key={logo.src}
                className="flex h-16 w-[7.5rem] shrink-0 snap-center items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={60}
                  className="max-h-10 w-auto max-w-[10rem] object-contain opacity-70 grayscale transition duration-300"
                  sizes="10rem"
                />
              </div>
            ))}
          </div>

          {pageCount > 1 ? (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: pageCount }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show partner logo page ${index + 1}`}
                  onClick={() => goToMobilePage(index)}
                  aria-current={index === activePage ? "true" : undefined}
                  className="flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#08234a]"
                >
                  <span aria-hidden="true" className={`h-2 rounded-full transition ${index === activePage ? "w-7 bg-[#006cdb]" : "w-2 bg-[#dce5ef]"}`} />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
