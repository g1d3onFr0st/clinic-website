import { type TranslationsKeys } from "@/lib/consts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useT } from "@/lib/appStore";
import { motion } from "motion/react";

export function Procedures() {
  const T = useT();

  return (
    <section
      id="procedures"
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
        {T("procedures")}
      </motion.h2>

      <div
        className="
          w-full
          max-w-6xl
          grid
          grid-cols-1
          gap-10
          lg:gap-16
          items-center
        "
        // lg:grid-cols-2
      >
        {/* Biography */}
        <div className="text-lg leading-8 lg:text-xl lg:leading-9 ">
          <Accordion>
            {Array.from({ length: 8 }, (_, i) => {
              return (
                <motion.div
                  key={`p${i + 1}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    ease: "easeOut",
                    delay: Math.min(i * 0.06, 0.36),
                  }}
                >
                  <AccordionItem value={`p${i + 1}`}>
                    <AccordionTrigger className="text-3xl">
                      {T(`p${i + 1}Name` as TranslationsKeys)}
                    </AccordionTrigger>
                    <AccordionContent className="text-xl">
                      <p>{T(`p${i + 1}Description` as TranslationsKeys)}</p>
                      {/* <img
                        src={`/images/surgeries/p${i + 1}.png`}
                        alt=""
                      /> */}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </div>
        {/* Video */}
        {/* <div className="w-full overflow-hidden rounded-2xl shadow-xl">
          <video
            className="aspect-video w-full object-cover"
            autoPlay
            muted
            playsInline
            preload="metadata"
          >
            <source
              src={lang === "en" ? englishSrc : arabicSrc}
              type="video/mp4"
            />
            Your browser does not support the video element.
          </video>
        </div> */}
      </div>
    </section>
  );
}
