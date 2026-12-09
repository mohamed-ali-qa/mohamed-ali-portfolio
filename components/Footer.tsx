import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { toExternal } from "@/lib/utils";
import { About } from "@/types/AboutTypes";
import { connection } from "next/server";
import { Suspense } from "react";

async function CurrentYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

export function FooterFallback() {
  return (
    <footer className="border-t border-border" aria-hidden="true">
      <div className="flex flex-col items-center justify-between gap-4 wrap px-5 py-6 sm:flex-row md:px-8">
        <div className="flex items-center gap-4">
          <div className="h-5 w-5 animate-pulse bg-surface" />
          <div className="h-5 w-5 animate-pulse bg-surface" />
        </div>
        <div className="h-4 w-56 animate-pulse bg-surface" />
      </div>
    </footer>
  );
}

function Footer({ about }: { about?: About | null }) {
  return (
    <footer className="border-t border-border">
      <div className="flex flex-col items-center justify-between gap-4 wrap px-5 py-6 sm:flex-row md:px-8">
        <div className="flex items-center gap-4 text-muted-foreground">
          {about?.linkedinUrl && (
            <Link
              href={toExternal(about.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-lg transition-colors hover:text-foreground"
            >
              <FaLinkedinIn />
            </Link>
          )}
          {about?.githubUrl && (
            <Link
              href={toExternal(about.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-lg transition-colors hover:text-foreground"
            >
              <FiGithub />
            </Link>
          )}
        </div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          ©{" "}
          <Suspense fallback="...">
            <CurrentYear />
          </Suspense>{" "}
          Muhamed Ali. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
