// import { Button } from "@/components/ui/button";

// export function AppointmentForm() {

//   return (
//     <div
//       className="    col-start-1
//     row-start-2
// h-full
//     lg:col-start-1
//     lg:row-start-1
//     lg:row-span-2
//     flex items-end justify-start lg:items-center
// "
//     >
//       <Button className="rounded-2xl scale-80 sm:scale-80 md:scale-80 lg:scale-100  ">
//         {T("bookAppointment")}
//       </Button>
//     </div>
//   );
// }
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogHeader,
} from "@/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore, useT } from "@/lib/appStore";
import { useState } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  CalendarPlus,
  Cake,
  Globe,
  Phone,
  Send,
  StickyNote,
  User,
} from "lucide-react";

export function AppointmentForm() {
  const lang = useAppStore((s) => s.lang);
  const T = useT();
  const [formInfo, setFormInfo] = useState({
    name: "",
    dob: "",
    phoneNumber: "",
    cc: "",
    doa: "",
    notes: "",
  });
  const [isOpen, setIsOpen] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { doa } = formInfo;
    const day = new Date(doa).getDay() + 1;
    if (day === 3 || day === 6) return alert(T("alert"));
    type AppointmentData = {
      name: string;
      dob: string;
      phoneNumber: string;
      cc: string;
      doa: string;
      notes: string;
    };

    function createWhatsAppUrl(data: AppointmentData) {
      const message =
        lang === "ar"
          ? `طلب حجز موعد

الاسم: ${data.name}
تاريخ الميلاد: ${data.dob}
رقم الهاتف: +${data.cc}${data.phoneNumber}
تاريخ الموعد: ${data.doa}
الملاحظات: ${data.notes || "لا توجد"}`
          : `Appointment Request

Name: ${data.name}
Date of Birth: ${data.dob}
Phone Number: +${data.cc}${data.phoneNumber}
Appointment Date: ${data.doa}
Notes: ${data.notes || "None"}`;

      const doctorNumber = "96407809959129";

      return `https://wa.me/${doctorNumber}?text=${encodeURIComponent(message)}`;
    }
    function openUrl(url: string) {
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";

      document.body.appendChild(anchor);

      anchor.click();

      anchor.remove();
    }
    const url = createWhatsAppUrl(formInfo);
    openUrl(url);
    setIsOpen(false);
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="
        col-start-1
        row-start-2

        lg:col-start-1
        lg:row-start-1
        lg:row-span-2

        flex
        items-center
        justify-start

        lg:justify-center
      "
    >
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger
          render={
            <Button
              className="
        group
        gap-2
        rounded-2xl
        px-6
        py-5
        text-xs
        font-semibold
        shadow-lg
        shadow-primary/25
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:shadow-xl
        hover:shadow-primary/35
        active:translate-y-0
        sm:text-sm
        lg:text-base
      "
            />
          }
        >
          <CalendarPlus className="size-4 transition-transform duration-200 group-hover:rotate-6 sm:size-5" />
          {T("bookAppointment")}
        </DialogTrigger>
        <DialogContent className="z-999 mt-8 max-h-[88vh] gap-0 overflow-hidden rounded-3xl border-0 p-0 shadow-2xl ring-1 ring-primary/10 sm:max-w-xl">
          <DialogHeader className="gap-2 border-b border-primary/10 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent px-6 py-6 text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-center gap-3"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <CalendarPlus className="size-5" />
              </div>
              <div className="space-y-0.5">
                <DialogTitle className="text-xl font-bold tracking-tight">
                  {T("bookAppointment")}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {T("bookAppointmentDescription")}
                </DialogDescription>
              </div>
            </motion.div>
          </DialogHeader>
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 }}
            className="max-h-[calc(88vh-9rem)] overflow-y-auto px-6 py-6"
          >
            <FieldSet>
              <FieldGroup className="gap-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <User className="size-3.5" />
                        {T("name")}
                      </FieldLabel>
                      <Input
                        required
                        className="h-11 rounded-xl bg-background/80 px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({ ...formInfo, name: e.target.value })
                        }
                      />
                    </FieldContent>
                  </Field>
                  <Field>
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Cake className="size-3.5" />
                        {T("dob")}{" "}
                      </FieldLabel>
                      <Input
                        required
                        type="date"
                        className="h-11 rounded-xl bg-background/80 px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({ ...formInfo, dob: e.target.value })
                        }
                      />
                    </FieldContent>
                  </Field>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Phone className="size-3.5" />
                        {T("phoneNumber")}{" "}
                      </FieldLabel>
                      <Input
                        required
                        inputMode="tel"
                        className="h-11 rounded-xl bg-background/80 px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({
                            ...formInfo,
                            phoneNumber: e.target.value,
                          })
                        }
                      />
                    </FieldContent>
                  </Field>
                  <Field>
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Globe className="size-3.5" />
                        {T("cc")}{" "}
                      </FieldLabel>
                      <Input
                        required
                        inputMode="numeric"
                        className="h-11 rounded-xl bg-background/80 px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({ ...formInfo, cc: e.target.value })
                        }
                      />
                    </FieldContent>
                  </Field>
                </div>
                <FieldSeparator className="my-1" />
                <div className="rounded-2xl border border-primary/10 bg-primary/5 p-4">
                  <Field>
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <CalendarDays className="size-3.5" />
                        {T("doa")}{" "}
                      </FieldLabel>
                      <Input
                        type="date"
                        required
                        className="h-11 rounded-xl bg-background px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({ ...formInfo, doa: e.target.value })
                        }
                      />
                    </FieldContent>
                  </Field>
                  <Field className="mt-4">
                    <FieldContent>
                      <FieldLabel className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <StickyNote className="size-3.5" />
                        {T("notes")}{" "}
                      </FieldLabel>
                      <Textarea
                        className="min-h-24 rounded-xl bg-background px-3.5 shadow-sm transition-shadow focus-visible:shadow-md"
                        onChange={(e) =>
                          setFormInfo({ ...formInfo, notes: e.target.value })
                        }
                      />
                    </FieldContent>
                  </Field>
                </div>
              </FieldGroup>
              <Button
                type="submit"
                className="group mt-5 w-full gap-2 rounded-xl py-5 font-semibold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/35 active:translate-y-0"
              >
                <Send className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                {T("submit")}
              </Button>
            </FieldSet>
          </motion.form>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
