import { useAppContext } from "@/integrations/context/useAppContext";
import arabicSrc from "@/assets/videos/arabic.mp4";
import englishSrc from "@/assets/videos/english.mp4";

export function Biography() {
  const { T, lang } = useAppContext();
  const videoSrc = lang === "en" ? englishSrc : arabicSrc;
  return (
    <section
      id="biography"
      className="
        min-h-screen
        px-6 py-20
        lg:px-20
        flex flex-col
        items-center
        justify-center
        gap-12
        bg-[#EBEDEC]
        dark:bg-zinc-950
      "
    >
      <h2 className="text-4xl font-bold lg:text-6xl before:w-0 ">{T("bio")}</h2>

      <div
        className="
          w-full
          max-w-6xl
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
          lg:gap-16
          items-center
        "
      >
        {/* Biography */}
        <p className="text-lg leading-8 lg:text-xl lg:leading-9 ">
          {T("biography")
            .split("")
            .map((t, i) => (
              <span
                key={i}
                className={i === 0 ? "font-bold text-9xl!" : ""}
              >
                {t}
              </span>
            ))}
        </p>

        {/* Video */}
        <div className="w-full overflow-hidden rounded-2xl shadow-xl">
          <video
            key={videoSrc}
            className="aspect-video w-full object-cover"
            autoPlay
            muted
            playsInline
            preload="metadata"
          >
            <source
              src={videoSrc}
              type="video/mp4"
            />
            Your browser does not support the video element.
          </video>
        </div>
      </div>
    </section>
  );
}
