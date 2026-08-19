// import { Button } from "@/components/ui/button";
// import { useAppContext } from "@/integrations/context/useAppContext";

// export function AppointmentForm() {
//   const { T } = useAppContext();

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
import { useAppContext } from "@/integrations/context/useAppContext";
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
import { useState } from "react";

export function AppointmentForm() {
  const { T, lang } = useAppContext();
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
    <div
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
      <Dialog
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <DialogTrigger
          render={
            <Button
              className="
        rounded-2xl
        text-xs
        sm:text-sm
        lg:text-base
      "
            />
          }
        >
          {T("bookAppointment")}
        </DialogTrigger>
        <DialogContent className="z-999 mt-15 max-h-150 overflow-y-scroll">
          <DialogHeader>
            <DialogTitle>{T("bookAppointment")}</DialogTitle>
            <DialogDescription>
              {T("bookAppointmentDescription")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("name")}</FieldLabel>
                    <Input
                      required
                      onChange={(e) =>
                        setFormInfo({ ...formInfo, name: e.target.value })
                      }
                    />
                  </FieldContent>
                </Field>
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("dob")} </FieldLabel>
                    <Input
                      required
                      type="date"
                      onChange={(e) =>
                        setFormInfo({ ...formInfo, dob: e.target.value })
                      }
                    />
                  </FieldContent>
                </Field>
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("phoneNumber")} </FieldLabel>
                    <Input
                      required
                      onChange={(e) =>
                        setFormInfo({
                          ...formInfo,
                          phoneNumber: e.target.value,
                        })
                      }
                    />
                  </FieldContent>
                </Field>
                <FieldSeparator />
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("cc")} </FieldLabel>
                    <Textarea
                      required
                      onChange={(e) =>
                        setFormInfo({ ...formInfo, cc: e.target.value })
                      }
                    />
                  </FieldContent>
                </Field>
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("doa")} </FieldLabel>
                    <Input
                      type="date"
                      required
                      onChange={(e) =>
                        setFormInfo({ ...formInfo, doa: e.target.value })
                      }
                    />
                  </FieldContent>
                </Field>
                <FieldSeparator />
                <Field>
                  <FieldContent>
                    <FieldLabel>{T("notes")} </FieldLabel>
                    <Textarea
                      onChange={(e) =>
                        setFormInfo({ ...formInfo, notes: e.target.value })
                      }
                    />
                  </FieldContent>
                </Field>
              </FieldGroup>
              <Button type="submit">{T("submit")}</Button>
            </FieldSet>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
