import { useState } from "react";
import { HERO_MEDIA } from "../constants";
import { useMediaQuery } from "../utils/useMediaQuery";
import { Landscape } from "./Landscape";

const MEDIA_CLASS = "absolute inset-0 size-full object-cover object-bottom";

export const HeroBackground = () => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <>
        <div className="absolute left-1/2 top-[55%] size-[260px] -translate-x-1/2 animate-sun rounded-full bg-white opacity-95 blur-[36px] lg:top-[430px]" />
        <Landscape withGround />
      </>
    );
  }

  return (
    <>
      {reducedMotion ? (
        <img src={HERO_MEDIA.poster} alt="" className={MEDIA_CLASS} onError={() => setFailed(true)} />
      ) : (
        <video
          aria-hidden="true"
          className={MEDIA_CLASS}
          src={HERO_MEDIA.video}
          poster={HERO_MEDIA.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={() => setFailed(true)}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/40 via-white/10 to-transparent" />
    </>
  );
};
