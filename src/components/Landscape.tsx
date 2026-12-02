type LandscapeProps = {
  withGround?: boolean;
};

export const Landscape = ({ withGround = false }: LandscapeProps) => (
  <svg
    aria-hidden
    viewBox="0 0 1440 420"
    preserveAspectRatio="none"
    className="pointer-events-none absolute bottom-0 left-[-5%] h-[300px] w-[110%] lg:h-[420px]"
  >
    <path
      className="animate-drift"
      d="M-60 230 Q120 150 240 200 T480 170 T720 210 T960 150 T1200 190 T1500 160 V420 H-60Z"
      fill="#C9C0FF"
      fillOpacity="0.55"
    />
    <path
      className="animate-drift-slow"
      d="M-60 290 Q180 200 360 270 T720 250 T1080 280 T1500 230 V420 H-60Z"
      fill="#AB9DFF"
      fillOpacity="0.5"
    />
    <path
      className="animate-drift-fast"
      d="M-60 350 Q240 290 480 340 T960 330 T1500 320 V420 H-60Z"
      fill="#FFB2F7"
      fillOpacity="0.45"
    />
    {withGround && <path d="M-60 392 Q360 350 720 386 T1500 372 V420 H-60Z" fill="#fff" fillOpacity="0.9" />}
  </svg>
);
