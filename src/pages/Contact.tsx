import { useT } from "@/lib/appStore";
import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { motion } from "motion/react";

export function Contact() {
  const T = useT();

  return (
    <section
      id="contact"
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
      {/* Same section title style */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl font-bold lg:text-6xl before:w-0"
      >
        {T("contact")}
      </motion.h2>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="flex w-full max-w-xl flex-col"
      >
        <div
          className="
    flex items-center gap-5
    border-b border-zinc-300
    py-6
    dark:border-zinc-800
  "
        >
          <div
            className="
      flex size-12 shrink-0
      items-center justify-center
      rounded-full
      bg-zinc-900 text-white
      dark:bg-zinc-100 dark:text-zinc-900
    "
          >
            <CalendarDays size={21} />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {T("workingDays")}
            </span>

            <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {T("workingDaysValue")}
            </span>
          </div>
        </div>

        <div
          className="
    flex items-center gap-5
    border-b border-zinc-300
    py-6
    dark:border-zinc-800
  "
        >
          <div
            className="
      flex size-12 shrink-0
      items-center justify-center
      rounded-full
      bg-zinc-900 text-white
      dark:bg-zinc-100 dark:text-zinc-900
    "
          >
            <Clock size={21} />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {T("workingHours")}
            </span>

            <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {T("workingHoursValue")}
            </span>
          </div>
        </div>

        <div
          className="
    flex items-center gap-5
    border-b border-zinc-300
    py-6
    dark:border-zinc-800
  "
        >
          <div
            className="
      flex size-12 shrink-0
      items-center justify-center
      rounded-full
      bg-zinc-900 text-white
      dark:bg-zinc-100 dark:text-zinc-900
    "
          >
            <MapPin size={21} />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {T("location")}
            </span>
            <a
              href="https://maps.app.goo.gl/UPiDUexsar7Zum4B9?g_st=atm"
              target="_blank"
              rel="noreferrer"
            >
              <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {T("locationValue")}
              </span>
            </a>
          </div>
        </div>
        {/* <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3334.0125067154263!2d44.3164588!3d33.3184885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15577d000ad39c0f%3A0x3879f2efabb34503!2z2LnZitin2K_YqSDYp9mE2K_Zg9iq2YjYsSDYs9in2YXYsSDYtdio2KfYrSDYs9mE2YXYp9mGINin2YTYudio2YrYr9mK!5e0!3m2!1sen!2siq!4v1787156205507!5m2!1sen!2siq"
          width="600"
          height="450"
          className="border-0"
          // allowfullscreen=""
          loading="lazy"
          // referrerpolicy="strict-origin-when-cross-origin"
        ></iframe> */}

        <div
          className="
    flex items-center gap-5
    border-b border-zinc-300
    py-6
    dark:border-zinc-800
  "
        >
          <div
            className="
      flex size-12 shrink-0
      items-center justify-center
      rounded-full
      bg-zinc-900 text-white
      dark:bg-zinc-100 dark:text-zinc-900
    "
          >
            <Phone size={21} />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {T("phone")}
            </span>

            <a href="tel:+96407809959129">
              <span
                dir="ltr"
                className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
              >
                {T("phoneValue")}
              </span>
            </a>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex items-center justify-center gap-5 pt-10">
          <a
            href="https://wa.me/96407809959129"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="
              flex size-12 items-center justify-center
              rounded-full border border-zinc-300
              text-xl
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-zinc-900 hover:text-white
              dark:border-zinc-700
              dark:hover:bg-zinc-100 dark:hover:text-zinc-900
            "
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://www.instagram.com/dr.samer.sabah.salman.clinic?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="
              flex size-12 items-center justify-center
              rounded-full border border-zinc-300
              text-xl
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-zinc-900 hover:text-white
              dark:border-zinc-700
              dark:hover:bg-zinc-100 dark:hover:text-zinc-900
            "
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.linkedin.com/in/samer-sabah-alobaidi-mbchb-cabs-facs-b85b7447?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="
              flex size-12 items-center justify-center
              rounded-full border border-zinc-300
              text-xl
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-zinc-900 hover:text-white
              dark:border-zinc-700
              dark:hover:bg-zinc-100 dark:hover:text-zinc-900
            "
          >
            <FaLinkedinIn />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
