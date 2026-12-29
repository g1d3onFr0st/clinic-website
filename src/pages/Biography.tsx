import arabicSrc from "@/assets/videos/arabic.mp4";
import englishSrc from "@/assets/videos/english.mp4";
import { useAppStore, useT } from "@/lib/appStore";
import { motion } from "motion/react";

export function Biography() {
  const lang = useAppStore((s) => s.lang);
  const T = useT();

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
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl font-bold lg:text-6xl before:w-0 "
      >
        {T("bio")}
      </motion.h2>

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
        <motion.p
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-lg leading-8 lg:text-xl lg:leading-9 "
        >
          {T("biography")
            .split("")
            .map((t, i) => (
              <span key={i} className={i === 0 ? "font-bold text-9xl!" : ""}>
                {t}
              </span>
            ))}
        </motion.p>

        {/* Video */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="w-full overflow-hidden rounded-2xl shadow-xl"
        >
          <video
            key={videoSrc}
            className="aspect-video w-full object-cover"
            autoPlay
            muted
            playsInline
            preload="metadata"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </motion.div>
      </div>
    </section>
  );
}
