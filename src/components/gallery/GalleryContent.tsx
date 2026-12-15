import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {ArrowRight,Asterisk,Camera,Clapperboard} from "lucide-react";
import {useTranslations} from "next-intl";


function getVideoEmbedUrl(rawUrl: string) {
  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (url.protocol !== "https:") {
    return null;
  }

  const host = url.hostname.toLowerCase();

  if (
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com"
  ) {
    const videoId = url.searchParams.get("v");
    return videoId && /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  }

  if (host === "youtu.be") {
    const videoId = url.pathname.slice(1).split("/")[0];
    return videoId && /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  }

  if (host === "vimeo.com" || host === "www.vimeo.com") {
    const videoId = url.pathname.split("/").filter(Boolean)[0];
    return videoId && /^\d+$/.test(videoId)
      ? `https://player.vimeo.com/video/${videoId}`
      : null;
  }

  return null;
}

type Photo={src:string;alt:string;title:string;category:string};
type Video={title:string;url:string};
function PhotoGallery({photos}:{photos:Photo[]}){
  const t=useTranslations("gallery");
  if (photos.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-burgundy/20 bg-white/70 px-6 py-12 text-center sm:px-10 sm:py-16">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-gold-second text-burgundy">
          <Camera size={26} strokeWidth={1.7} />
        </div>
        <h3 className="mt-5 font-heading text-2xl uppercase text-burgundy sm:text-3xl">
          {t("emptyPhotos")}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-texts sm:text-base">
          {t("emptyPhotosText")}
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo)=>(
        <li key={photo.src}>
          <figure className="group relative overflow-hidden rounded-2xl bg-burgundy">
            <div className="relative aspect-[4/5]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-burgundy/90 via-burgundy/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-burgundy">
                  {photo.category}
                </span>
                <p className="mt-3 font-heading text-2xl uppercase leading-tight text-white sm:text-3xl">
                  {photo.title}
                </p>
              </figcaption>
            </div>
          </figure>
        </li>
      ))}
    </ul>
  );
}

function VideoGallery({videos}:{videos:Video[]}){
  const t=useTranslations("gallery");
  if (videos.length === 0) {
    return (
      <div className="rounded-3xl border border-white/15 bg-white/[0.04] px-6 py-10 sm:px-10 sm:py-12">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gold text-burgundy">
            <Clapperboard size={25} strokeWidth={1.7} />
          </div>
          <div>
            <h3 className="font-heading text-2xl uppercase text-ivory sm:text-3xl">
              {t("emptyVideos")}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {t("emptyVideosText")}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {videos.map((video)=>{
        const embedUrl = getVideoEmbedUrl(video.url);

        return (
          <li
            key={video.url}
            className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04]"
          >
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={video.title}
                className="aspect-video w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div className="flex aspect-video items-center justify-center px-6 text-center text-sm text-ivory/75">
                {t("invalidVideo")}
              </div>
            )}
            <h3 className="p-4 font-heading text-xl uppercase text-ivory sm:text-2xl">
              {video.title}
            </h3>
          </li>
        );
      })}
    </ul>
  );
}

export function GalleryContent(){
  const t=useTranslations("gallery");
  const photos=t.raw("photos") as Photo[];const videos=t.raw("videos") as Video[];
  return (
    <main>
      <section
        aria-labelledby="gallery-photos-heading"
        className="bg-ivory py-14 sm:py-16 md:py-20"
      >
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm">
              <Asterisk className="size-5" strokeWidth={3} />
              <span>{t("photos")}</span>
            </div>
            <h2
              id="gallery-photos-heading"
              className="font-heading text-[clamp(2.75rem,9vw,5rem)] uppercase leading-[0.94] text-burgundy"
            >
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-texts sm:text-lg">
              {t("text")}
            </p>
          </div>

          <PhotoGallery photos={photos}/>
        </div>
      </section>

      <section
        aria-labelledby="gallery-videos-heading"
        className="bg-burgundy py-14 sm:py-16 md:py-20"
      >
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold sm:text-sm">
              <Asterisk className="size-5" strokeWidth={3} />
              <span>{t("videos")}</span>
            </div>
            <h2
              id="gallery-videos-heading"
              className="font-heading text-[clamp(2.75rem,9vw,5rem)] uppercase leading-[0.94] text-ivory"
            >
              {t("moments")}
            </h2>
          </div>

          <VideoGallery videos={videos}/>

          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-burgundy transition-colors hover:bg-gold-second focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-second"
          >
            {t("start")}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
