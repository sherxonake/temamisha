import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SectionTitle } from "@/components/SectionTitle";
import { BookingForm } from "@/components/BookingForm";
import { MapBlock } from "@/components/MapBlock";
import { dishes, formatPrice, instagramImages, INSTAGRAM_URL, MAP_URL } from "./data";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const section = "border-b border-line py-10 md:py-12";
const btnRed =
  "rounded-[6px] bg-red px-6 py-3 text-center text-sm font-semibold transition-colors hover:bg-[#a80d26]";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="pb-16 md:pb-0">
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-line bg-[#1d2124]">
          <Photo
            src="/images/hero.jpg"
            alt=""
            priority
            sizes="100vw"
            className="!absolute inset-0 -z-20 !rounded-none !border-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/90 via-bg/70 to-bg/30 md:bg-gradient-to-r md:from-bg md:via-bg/75 md:to-transparent"
          />
          <div className={`${wrap} flex min-h-[460px] items-center py-14 md:min-h-[440px]`}>
            <div className="max-w-[560px]">
              <h1 className="font-serif text-[44px] font-medium leading-[1.05] md:text-[56px]">
                Навоийдаги биринчи грузин ресторани
              </h1>
              <p className="mt-4 text-base text-white/90">Хинкали, хачапури ва грузин виноси</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#booking" className={btnRed}>Стол буюртма</a>
                <a
                  href="#menu"
                  className="rounded-[6px] border border-white/70 px-6 py-3 text-center text-sm font-semibold transition-colors hover:bg-white/10"
                >
                  Менюни кўриш
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className={section}>
          <div className={`${wrap} grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-10`}>
            <div>
              <SectionTitle>Биз ҳақимизда</SectionTitle>
              <p className="mt-5 max-w-[460px] text-[15px] leading-relaxed text-white/90">
                Грузин таомлари, самимий муҳит ва яқинлар билан илиқ суҳбатлар. Ҳар бир учрашувга ўзгача таъм бағишлаймиз.
              </p>
              <dl className="mt-7 grid grid-cols-3 text-sm">
                {["Яндекс 5.0", "14 000+ обуначи", "00:00 гача"].map((f, i) => (
                  <div key={f} className={`px-2 py-1 text-center sm:px-4 ${i > 0 ? "border-l border-line" : "pl-0 text-left"}`}>
                    <dd>{f}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Photo src="/images/interior.jpg" alt="TEMA ресторани ичкариси" sizes="(min-width: 768px) 55vw, 100vw" className="aspect-[3/2] md:aspect-[16/7] md:h-full md:w-full" />
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className={section}>
          <div className={wrap}>
            <SectionTitle aside="намуна нарх">Машҳур таомлар</SectionTitle>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-6">
              {dishes.map((d) => (
                <li key={d.name}>
                  <Photo src={d.image} alt={d.name} className="aspect-[4/3]" />
                  <div className="mt-2 flex flex-col gap-0.5 border-b border-line pb-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-serif text-lg leading-tight">{d.name}</span>
                    <span className="text-sm text-white/90">{formatPrice(d.price)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Booking */}
        <section id="booking" className={section}>
          <div className={`${wrap} grid gap-8 md:grid-cols-[1.15fr_1fr] md:gap-10`}>
            <div>
              <SectionTitle>Стол буюртма қилиш</SectionTitle>
              <div className="mt-6">
                <BookingForm />
              </div>
            </div>
            <Photo src="/images/booking-table.jpg" alt="" sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[3/2] md:aspect-auto md:h-full md:min-h-[260px]" />
          </div>
        </section>

        {/* Location */}
        <section id="location" className={section}>
          <div className={`${wrap} grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-10`}>
            <div>
              <SectionTitle>Манзил</SectionTitle>
              <ul className="mt-6 space-y-4 text-[15px]">
                <li className="flex items-center gap-3"><Icon name="map-pin" className="text-red" /> Навоий, Ёшлик кўчаси, 6-қават</li>
                <li className="flex items-center gap-3"><Icon name="clock" /> __:00 – 00:00</li>
                <li className="flex items-center gap-3"><Icon name="phone" /> +998 __ ___ __ __</li>
              </ul>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block border-b border-white/60 pb-0.5 text-sm transition-colors hover:border-white"
              >
                Яндекс Карталарда очиш
              </a>
            </div>
            <MapBlock />
          </div>
        </section>

        {/* Instagram */}
        <section className="border-b border-line py-10 md:py-12">
          <div className={wrap}>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block">
              <SectionTitle>@tema.rest.navoi</SectionTitle>
            </a>
            <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
              {instagramImages.map((src) => (
                <li key={src} className="w-[46%] shrink-0 snap-start md:w-auto">
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Photo src={src} alt="" sizes="(min-width: 768px) 20vw, 46vw" className="aspect-square" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="pb-24 md:pb-0">
        <div className={`${wrap} grid gap-5 py-8 text-sm md:grid-cols-[auto_1fr_1fr_1fr_auto] md:items-center md:gap-8`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/tema-wordmark.svg" alt="TEMA Georgian Restaurant" className="h-12 w-auto self-start" />
          <p className="flex items-center gap-3 md:border-l md:border-line md:pl-8"><Icon name="map-pin" size={20} /> Навоий, Ёшлик кўчаси, 6-қават</p>
          <p className="flex items-center gap-3 md:border-l md:border-line md:pl-8"><Icon name="clock" size={20} /> __:00 – 00:00</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:border-l md:border-line md:pl-8">
            <Icon name="instagram" size={20} /> @tema.rest.navoi
          </a>
          <p className="text-muted md:border-l md:border-line md:pl-8">© 2026 TEMA</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 p-3 backdrop-blur md:hidden">
        <a href="#booking" className={`${btnRed} block`}>Стол буюртма</a>
      </div>
    </>
  );
}
