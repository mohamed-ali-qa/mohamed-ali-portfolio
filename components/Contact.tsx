import { toExternal } from "@/lib/utils";
import { About } from "@/types/AboutTypes";
import { FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

export function ContactFallback() {
  return (
    <section id="contact" className="border-t border-border" aria-hidden="true">
      <div className="wrap flex flex-col items-center gap-8 px-5 py-14 sm:py-16 md:px-8 md:py-20">
        <div className="max-w-xl text-center">
          <p className="mb-2 text-xs font-bold uppercase text-brand-green">
            Contact
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Let&apos;s make quality a feature.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Have a QA challenge or an open role? Drop me an email or connect on
            LinkedIn.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 md:flex-row">
          <a
            href=""
            className="inline-flex items-center bg-brand-green text-ink text-[16px] font-semibold py-2 px-4 gap-2  sm:text-xl border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
          >
            Contact Me <FaLinkedin />
          </a>
          <a
            href=""
            className="inline-flex items-center bg-brand-green text-ink text-[16px] font-semibold py-2 px-4 gap-2  sm:text-xl border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
          >
            Send Email <IoIosMail />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact({ about }: { about?: About | null }) {
  return (
    <section id="contact" className="border-t border-border">
      <div className="wrap flex flex-col items-center gap-8 px-5 py-14 sm:py-16 md:px-8 md:py-20">
        <div className="max-w-xl text-center">
          <p className="mb-2 text-xs font-bold uppercase text-brand-green">
            Contact
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Let&apos;s make quality a feature.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Have a QA challenge or an open role? Drop me an email or connect on
            LinkedIn.
          </p>
        </div>
        <div className="flex flex-col items-center md:flex-row gap-4">
          {about?.linkedinUrl && (
            <a
              href={toExternal(about.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-brand-green text-ink text-[16px] font-semibold py-2 px-4 gap-2  sm:text-xl border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
            >
              Contact Me <FaLinkedin />
            </a>
          )}
          {about?.email && (
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(about.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-brand-green text-ink text-[16px] font-semibold py-2 px-4 gap-2  sm:text-xl border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
            >
              Send Email <IoIosMail />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
