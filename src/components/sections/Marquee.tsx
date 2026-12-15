import {Asterisk} from "lucide-react";
import {useTranslations} from "next-intl";

function MarqueeGroup({ariaHidden=false,iconClass="",items}:{ariaHidden?:boolean;iconClass?:string;items:string[]}){
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {/* repeated twice so one group is always wider than the screen */}
      {[0, 1].flatMap((round) =>
        items.map((text) => (
          <div key={`${round}-${text}`} className="flex items-center">
            <span>{text}</span>
            <Asterisk
              className={`mx-5 size-4 shrink-0 md:mx-8 md:size-6 ${iconClass}`}
              strokeWidth={3}
            />
          </div>
        )),
      )}
    </div>
  );
}

export function Marquee(){
  const brand=useTranslations("brand");const home=useTranslations("home");const items=["Ahati Weddings",...brand("tagline").split(" • "),home("heroEyebrow")];
  return (
    <div className="relative z-30 -top-5 overflow-hidden py-2 sm:py-12 md:-mt-12 md:py-16">
      {/* BACK band: gold, tilted the other way, scrolls right */}
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[1.5deg] bg-gold py-7.5 md:py-9.5">
        <div className="animate-marquee-reverse flex w-max font-display text-xs font-extrabold uppercase tracking-wide whitespace-nowrap text-burgundy sm:text-sm md:text-lg">
          <MarqueeGroup items={items}/>
          <MarqueeGroup ariaHidden items={items}/>
        </div>
      </div>

      {/* FRONT band: gold-second, scrolls left */}
      <div className="relative -ml-[5%] w-[110%] -rotate-2 bg-gold-second py-4 shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:py-5 md:py-7">
        <div className="animate-marquee flex w-max font-display text-sm font-black uppercase tracking-wide whitespace-nowrap text-burgundy sm:text-lg md:text-3xl">
          <MarqueeGroup iconClass="text-gold" items={items}/>
          <MarqueeGroup ariaHidden iconClass="text-gold" items={items}/>
        </div>
      </div>
    </div>
  );
}