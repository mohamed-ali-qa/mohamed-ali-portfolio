import { FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { About } from "@/types/AboutTypes";
import { toExternal } from "@/lib/utils";

export function HeroFallback() {
  return (
    <section
      id="home"
      className="wrap flex flex-col items-center gap-8 px-5 pb-14 pt-24 sm:pt-28 md:px-8 md:pb-20 md:pt-32 lg:flex-row lg:gap-4"
      aria-hidden="true"
    >
      <div className="flex min-w-0 flex-1 flex-col items-center gap-3 text-center lg:items-start lg:text-left">
        <h1 className="font-display text-[clamp(2.5rem,12vw,3.75rem)] font-bold leading-[1.05] text-foreground md:text-6xl">
          Breaking{" "}
          <span className="inline-block -rotate-2 border-2 border-ink bg-brand-violet px-2 text-ink sm:px-3">
            software
          </span>{" "}
          so users never have to.
        </h1>
        <p className="max-w-lg text-base leading-5.5 text-muted-foreground md:text-lg">
          I test web and mobile apps, write clear bug reports, and automate
          repetitive checks so teams can ship with confidence.
        </p>
        <div className="mt-3 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            className="inline-flex items-center justify-center gap-1 border-2 border-ink bg-brand-yellow px-4 py-3 font-semibold text-primary-foreground shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
            href={""}
          >
            Download my CV
          </Link>
          <div className="flex items-center justify-center gap-3">
            <Link
              className="border-2 border-ink text-foreground font-semibold py-3 px-4 bg-popover shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
              href={""}
            >
              <FiGithub className="text-lg" />
            </Link>
            <Link
              className="border-2 border-ink text-foreground font-semibold py-3 px-4 bg-popover shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
              href={""}
            >
              <FaLinkedinIn className="text-lg" />
            </Link>
          </div>
        </div>
      </div>

      <Image
        src="/hero-bug-sharp.png"
        alt="Magnifying glass finding a bug on a web page"
        width={360}
        height={390}
        className="hidden h-auto w-full max-w-90 lg:block lg:w-[32%]"
        loading="eager"
      />
    </section>
  );
}

function Hero({ about }: { about?: About | null }) {
  return (
    <section
      id="home"
      className="wrap flex flex-col items-center gap-8 px-5 pb-14 pt-24 sm:pt-28 md:px-8 md:pb-20 md:pt-32 lg:flex-row lg:gap-4"
    >
      <div className="flex min-w-0 flex-1 flex-col items-center gap-3 text-center lg:items-start lg:text-left">
        <h1 className="font-display text-[clamp(2.5rem,12vw,3.75rem)] font-bold leading-[1.05] text-foreground md:text-6xl">
          Breaking{" "}
          <span className="inline-block -rotate-2 border-2 border-ink bg-brand-violet px-2 text-ink sm:px-3">
            software
          </span>{" "}
          so users never have to.
        </h1>
        <p className="max-w-lg text-base leading-5.5 text-muted-foreground md:text-lg">
          I test web and mobile apps, write clear bug reports, and automate
          repetitive checks so teams can ship with confidence.
        </p>
        <div className="mt-3 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          {about?.cv && (
            <Link
              href={about.cv}
              download="Mohamed-Ali-QA-CV.pdf"
              className="inline-flex items-center justify-center gap-1 border-2 border-ink bg-brand-yellow px-4 py-3 font-semibold text-primary-foreground shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
            >
              Download my CV
            </Link>
          )}

          <div className="flex items-center justify-center gap-3">
            {about?.githubUrl && (
              <Link
                href={toExternal(about.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-ink text-foreground font-semibold py-3 px-4 bg-popover shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
              >
                <FiGithub className="text-lg" />
              </Link>
            )}
            {about?.linkedinUrl && (
              <Link
                href={toExternal(about.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-ink text-foreground font-semibold py-3 px-4 bg-popover shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
              >
                <FaLinkedinIn className="text-lg" />
              </Link>
            )}
          </div>
        </div>
      </div>

      <Image
        src="/hero-bug-sharp.png"
        alt="Magnifying glass finding a bug on a web page"
        width={360}
        height={390}
        className="hidden h-auto w-full max-w-90 lg:block lg:w-[32%]"
        loading="eager"
      />
    </section>
  );
}

export default Hero;
