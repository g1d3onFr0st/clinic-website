// import { Button } from "../ui/button";
// import { AppointmentForm } from "@/pages/appointmentForm";
// import { Moon, Sun } from "lucide-react";
// import IraqiSVG from "@/assets/svgs/Iraq.svg?react";
// import BritishSVG from "@/assets/svgs/Great_Britain.svg?react";

// export function Header() {

//   // return (

//   //   <header
//   //     dir="ltr"
//   //     className="w-screen fixed z-100 top-0 dark:bg-red-900 text-shadow-white px-4 flex flex-col gap-4 h-15"
//   //   >
//   //     <div className="flex justify-around items-start h-3 text-[0.75rem] lg:*:text-[1rem]">
//   //       <p>Dr Samer Sabah AL-Obaidi</p>
//   //       <p>AL-Sabah Surgical Clinic</p>
//   //     </div>
//   //     <div className="grid grid-cols-[1fr_2fr_1fr] h-8">
//   //       <AppointmentForm />
//   //       <nav className="h-8">
//   //         <ul className="h-full flex-row gap-4 items-center justify-center hidden lg:flex">
//   //           <li>
//   //             <a href="#introduction">{T("intro")}</a>
//   //           </li>
//   //           <li>
//   //             <a href="#biography">{T("bio")}</a>
//   //           </li>
//   //           <li>
//   //             <a href="#surgeries">{T("surgeries")}</a>
//   //           </li>
//   //           <li>
//   //             <a href="#procedures">{T("procedures")}</a>
//   //           </li>
//   //           <li>
//   //             <a href="#contact">{T("contact")}</a>
//   //           </li>
//   //         </ul>
//   //         <Popover>
//   //           <PopoverTrigger></PopoverTrigger>
//   //           <PopoverContent></PopoverContent>
//   //         </Popover>
//   //       </nav>
//   //       <div className="h-8 flex justify-end items-center gap-4 ">
//   //         <Button
//   //           size="icon-xs"
//   //           variant="outline"
//   //           onClick={() => setTheme(theme === "light" ? "dark" : "light")}
//   //         >
//   //           {theme === "dark" ? (
//   //             <Sun className="size-4" />
//   //           ) : (
//   //             <Moon className="size-4" />
//   //           )}
//   //         </Button>
//   //         <Button
//   //           size="icon-xs"
//   //           variant="outline"
//   //           onClick={() => setLang(lang === "ar" ? "en" : "ar")}
//   //         >
//   //           {lang === "ar" ? (
//   //             <IraqiSVG className="size-4" />
//   //           ) : (
//   //             <BritishSVG className="size-4" />
//   //           )}
//   //         </Button>
//   //       </div>
//   //     </div>
//   //   </header>
//   // );

//   return (
//     <header className="w-screen fixed z-100 top-0 bg-gray-700  dark:bg-gray-700 px-4 h-15 grid grid-cols-2 lg:grid-cols-5 grid-rows-2 dark:border-b-5 border-b-5 border-black dark:border-white">
//       <AppointmentForm />
//       <div
//         className="    col-span-2
//     row-start-1

//     lg:col-start-2
//     lg:col-span-3
//      flex justify-between text-[14px] sm:text-[15px] lg:text-2xl"
//       >
//         <div className="italic">Dr Samer Sabah AL-Obaidi</div>
//         <div className="italic">AL-Sabah Surgical Clinic</div>
//       </div>
//       <div
//         className="    col-start-2
//     row-start-2

//     lg:col-start-5
//     lg:row-start-1
//     lg:row-span-2 flex justify-end items-end lg:items-center gap-2"
//       >
//         <Button
//           variant="outline"
//           className="rounded-2xl scale-80 lg:scale-100 "
//           onClick={() => setTheme(theme === "light" ? "dark" : "light")}
//         >
//           {theme === "dark" ? (
//             <Sun className="size-4" />
//           ) : (
//             <Moon className="size-4" />
//           )}
//         </Button>
//         <Button
//           className="rounded-2xl scale-80 lg:scale-100 "
//           variant="outline"
//           onClick={() => setLang(lang === "ar" ? "en" : "ar")}
//         >
//           {lang === "ar" ? (
//             <IraqiSVG className="size-4" />
//           ) : (
//             <BritishSVG className="size-4" />
//           )}
//         </Button>
//       </div>
//       <nav
//         className="    hidden
//         justify-center
//         items-center
//     lg:flex
//     lg:col-span-3
//     lg:col-start-2
//     lg:row-start-2"
//       >
//         <ul className=" h-full flex-row gap-4 items-center justify-center flex">
//           <li>
//             <a href="#introduction">{T("intro")}</a>
//           </li>
//           <li>
//             <a href="#biography">{T("bio")}</a>
//           </li>
//           <li>
//             <a href="#surgeries">{T("surgeries")}</a>
//           </li>
//           <li>
//             <a href="#procedures">{T("procedures")}</a>
//           </li>
//           <li>
//             <a href="#contact">{T("contact")}</a>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// }

import { Button } from "../ui/button";
import { AppointmentForm } from "@/pages/appointmentForm";
import { Moon, Sun } from "lucide-react";
import IraqiSVG from "@/assets/svgs/Iraq.svg?react";
import BritishSVG from "@/assets/svgs/Great_Britain.svg?react";
import { useAppStore, useT } from "@/lib/appStore";
import { useShallow } from "zustand/shallow";

export function Header() {
  const { theme, setTheme, lang, setLang } = useAppStore(
    useShallow((s) => ({
      theme: s.theme,
      setTheme: s.setTheme,
      lang: s.lang,
      setLang: s.setLang,
    })),
  );
  const T = useT();

  return (
    <header
      className="
        fixed top-0 z-100
        w-full
        grid grid-cols-2 grid-rows-2
        lg:grid-cols-5

        min-h-20
        lg:min-h-24

        px-4
        lg:px-8

        bg-white/90
        dark:bg-zinc-950/90
        backdrop-blur-md

        border-b
        border-zinc-200
        dark:border-zinc-800
      "
    >
      <AppointmentForm />

      {/* Doctor + Clinic */}
      <div
        className="
          col-span-2
          row-start-1

          lg:col-start-2
          lg:col-span-3
          lg:row-start-1

          flex
          items-center
          justify-between
          gap-3

          text-[12px]
          sm:text-sm
          md:text-base
          lg:text-xl
          xl:text-2xl
        "
      >
        <div className="italic whitespace-nowrap">{T("drName")}</div>

        <div className="italic whitespace-nowrap">{T("clinicName")}</div>
      </div>

      {/* Theme + Language */}
      <div
        className="
          col-start-2
          row-start-2

          lg:col-start-5
          lg:row-start-1
          lg:row-span-2

          flex
          items-center
          justify-end
          gap-2

          lg:justify-center
          lg:gap-3
        "
      >
        <Button
          size="icon"
          variant="outline"
          className="
            size-8
            rounded-full
            lg:size-9
          "
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          )}
        </Button>

        <Button
          size="icon"
          variant="outline"
          className="
            size-8
            rounded-full
            lg:size-9
          "
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        >
          {lang === "ar" ? (
            <IraqiSVG className="size-4" />
          ) : (
            <BritishSVG className="size-4" />
          )}
        </Button>
      </div>

      {/* Desktop Navigation */}
      <nav
        className="
          hidden

          lg:col-start-2
          lg:col-span-3
          lg:row-start-2

          lg:flex
          lg:items-center
          lg:justify-center
        "
      >
        <ul
          className="
            flex
            items-center
            justify-center
            gap-6
          "
        >
          <li>
            <a href="#introduction">{T("intro")}</a>
          </li>

          <li>
            <a href="#biography">{T("bio")}</a>
          </li>

          <li>
            <a href="#surgeries">{T("surgeries")}</a>
          </li>

          <li>
            <a href="#procedures">{T("procedures")}</a>
          </li>

          <li>
            <a href="#contact">{T("contact")}</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
