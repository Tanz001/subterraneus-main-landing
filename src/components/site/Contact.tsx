import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { company, quoteTypes } from "@/content/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const fieldClass =
  "mt-2 h-12 rounded-none border-0 border-b border-white/25 bg-transparent px-0 text-base text-white shadow-none placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-primary";

const schema = z.object({
  first: z.string().trim().min(1, "Enter a first name"),
  last: z.string().trim().min(1, "Enter a last name"),
  email: z.string().trim().min(1, "Enter an email").email("Enter a valid email"),
  phone: z.string().trim().optional(),
  service: z.string().min(1, "Pick a service"),
  message: z.string().trim().min(10, "Tell us a little more about the job"),
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
  const summaryRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      first: "",
      last: "",
      email: "",
      phone: "",
      service: "Service installation",
      message: "",
    },
  });

  const service = watch("service");
  const errorList = Object.entries(errors) as Array<[keyof FormValues, { message?: string }]>;

  const onSubmit = (data: FormValues) => {
    const body = [
      `Name: ${data.first} ${data.last}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : "",
      `Service: ${data.service}`,
      "",
      data.message,
    ]
      .filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""))
      .join("\n");

    toast.success("Opening your email app", {
      description: `Addressed to ${company.email}`,
    });
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      `${data.service} — ${data.first} ${data.last}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-secondary py-20 text-secondary-foreground lg:py-28">
      <div className="container-tight grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">
            Get In Touch With Our Team
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
            Whether you’re planning a new project, need service details, or want to learn more about
            how we can support your telecom or underground construction needs, our team is here to
            help. Fill out the form below and we’ll respond promptly with the information you’re
            looking for.
          </p>
          <p className="mt-4 font-display text-2xl text-primary">Ready to Start Your Project?</p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-[15px] text-white/55">Office</dt>
              <dd className="mt-1 text-lg">{company.place}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-white/55">Phone</dt>
              <dd className="mt-1 text-lg">
                <a href={company.phoneHref} className="underline underline-offset-4 hover:text-primary">
                  {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] text-white/55">Email</dt>
              <dd className="mt-1 text-lg break-all">
                <a href={`mailto:${company.email}`} className="underline underline-offset-4 hover:text-primary">
                  {company.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit, () => {
            requestAnimationFrame(() => summaryRef.current?.focus());
          })}
          className="lg:col-span-7 lg:pl-8"
          noValidate
        >
          <div className="h-1.5 w-16 bg-primary" aria-hidden />

          {isSubmitted && errorList.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="mt-6 border border-primary/40 bg-black/30 p-4 outline-none"
            >
              <p className="font-display text-lg text-primary">There is a problem</p>
              <ul className="mt-2 space-y-1 text-sm text-white/80">
                {errorList.map(([name, err]) => (
                  <li key={name}>
                    <a href={`#${name}`} className="underline underline-offset-2 hover:text-primary">
                      {err.message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <fieldset className="mt-8">
            <legend className="text-[15px] text-white/80">What do you need?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {quoteTypes.map((type) => {
                const on = service === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setValue("service", type, { shouldValidate: isSubmitted })}
                    className={`min-h-11 cursor-pointer px-4 text-sm font-semibold transition-colors ${
                      on
                        ? "bg-primary text-primary-foreground"
                        : "border border-white/25 text-white hover:border-primary hover:text-primary"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
            <input type="hidden" {...register("service")} />
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="first" className="text-[15px] text-white/80">
                First name
              </Label>
              <Input
                id="first"
                autoComplete="given-name"
                aria-invalid={Boolean(errors.first)}
                aria-describedby={errors.first ? "first-error" : undefined}
                className={fieldClass}
                {...register("first")}
              />
              {errors.first && (
                <p id="first-error" className="mt-2 text-sm text-primary">
                  {errors.first.message}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="last" className="text-[15px] text-white/80">
                Last name
              </Label>
              <Input
                id="last"
                autoComplete="family-name"
                aria-invalid={Boolean(errors.last)}
                aria-describedby={errors.last ? "last-error" : undefined}
                className={fieldClass}
                {...register("last")}
              />
              {errors.last && (
                <p id="last-error" className="mt-2 text-sm text-primary">
                  {errors.last.message}
                </p>
              )}
            </div>
          </div>
          <div className="mt-6">
            <Label htmlFor="email" className="text-[15px] text-white/80">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={fieldClass}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-primary">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="mt-6">
            <Label htmlFor="phone" className="text-[15px] text-white/80">
              Phone <span className="font-normal text-white/45">(optional)</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              className={fieldClass}
              {...register("phone")}
            />
          </div>
          <div className="mt-6">
            <Label htmlFor="message" className="text-[15px] text-white/80">
              Message
            </Label>
            <Textarea
              id="message"
              rows={5}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${fieldClass} h-auto resize-y py-3`}
              {...register("message")}
            />
            {errors.message && (
              <p id="message-error" className="mt-2 text-sm text-primary">
                {errors.message.message}
              </p>
            )}
          </div>
          <button type="submit" disabled={isSubmitting} className="cta mt-8 disabled:opacity-60">
            {isSubmitting ? "Opening email" : "Send message"}
          </button>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            This opens your email app with the message addressed to {company.email}.
          </p>
        </form>
      </div>
    </section>
  );
}
