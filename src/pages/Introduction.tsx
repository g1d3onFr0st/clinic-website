// import imgSrc from "#/assets/images/introduction.webp";
// import drSrc from "#/assets/images/Dr_Samer.webp";
// import { useBreakpoint } from "@/lib/hooks";

// export function Introduction() {
//   const breakPoint = useBreakpoint();
//   return (
//     <section
//       id="introduction"
//       className="relative flex min-h-screen flex-col items-center pt-10 justify-start bg-cover bg-center bg-[#EBEDEC] "
//       style={{ backgroundImage: breakPoint === "lg" ? `url(${imgSrc})` : "" }}
//     >
//       <div className="absolute inset-0 dark:bg-black/50" />
//       <img
//         className="lg:absolute top-10 right-0 scale-100 sm:scale-110 lg:pb-0 pb-20"
//         src={drSrc}
//         alt=""
//       />

//       <div className="relative z-10 flex flex-col items-center justify-center gap-20 text-center Parisienne scale-80 sm:scale-85 md:scale-90 lg:scale-100 ">
//         <h1 className="text-5xl! font-bold text-black">
//           AL-Sabah Surgical Clinic
//         </h1>
//         <h2 className="text-7xl!">Dr Samer Sabah AL-Obaidi</h2>
//         <h2>
//           Specialized in Laparoscopy, Plastic Surgery, and General Surgery
//         </h2>
//         <h3 className="text-3xl!">M.B.Ch.B , CABS , FACS</h3>
//       </div>
//     </section>
//   );
// }

import imgSrc from "#/assets/images/introduction.webp";
import drSrc from "#/assets/images/Dr_Samer.webp";
import { useT } from "@/lib/appStore";
import { motion } from "motion/react";

export function Introduction() {
  const T = useT();
  return (
    <section
      id="introduction"
      className="
        relative
        flex min-h-screen flex-col
        items-center justify-start
        overflow-hidden
        bg-[#EBEDEC]
        bg-cover bg-center
        pt-20
      "
      style={{
        backgroundImage: `url(${imgSrc})`,
      }}
    >
      {/* Dark overlay only on desktop */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          dark:bg-black/50
        "
      />

      {/* Doctor image */}
      <motion.img
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="
          relative
          z-10
          w-full
          max-w-md
          object-contain

          sm:max-w-lg

          lg:absolute
          lg:right-0
          lg:top-10
          lg:w-auto
          lg:max-w-none
        "
        src={drSrc}
        alt="Dr Samer Sabah Al-Obaidi"
      />

      {/* Text */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
        }}
        className="
          relative z-20
          flex flex-col
          items-center justify-center
          gap-8
          px-4
          text-center
    in-[[lang=en]]:font-['Parisienne']
    in-[[lang=ar]]:font-['amiri']
          lg:gap-12
        "
      >
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl font-bold lg:text-6xl"
        >
          {T("clinicName")}
        </motion.h1>

        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl lg:text-7xl"
        >
          {T("drName")}
        </motion.h2>

        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl lg:text-4xl"
        >
          {T("specialties")}
        </motion.h2>

        <motion.h3
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl"
        >
          {T("certifications")}
        </motion.h3>
      </motion.div>
    </section>
  );
}
