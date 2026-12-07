import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

function Contact() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="wrap flex flex-col items-center gap-8 px-5 py-14 sm:py-16 md:px-8 md:py-20">
            <div className="max-w-xl text-center">
                <p className="mb-2 text-xs font-bold uppercase text-brand-green">
                    Contact
                </p>
                <h2 className="font-display text-4xl font-bold md:text-5xl">
                    Let's make quality a feature.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                    Have a test challenge or a role in mind? I'd love to hear what your
                    team is building.
                </p>
            </div>
            <Link href="#" className="inline-flex items-center bg-chart-2 text-ink font-semibold py-2 px-4 gap-2 text-[16] sm:text-xl border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none">
            Contact Me <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
      </div>
    </section>
  );
}

export default Contact;
