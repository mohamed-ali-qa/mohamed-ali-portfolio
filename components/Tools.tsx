import { SiJira, SiPostman, SiSelenium, SiTestrail } from "react-icons/si";
import Image from "next/image";

const tools = [
  {
    icon: <Image src="/playwright.png" alt="Playwright" width={35} height={35} />,
    name: "Playwright",
    use: "UI automation",
    tone: "bg-brand-green",
  },
  {
    icon: <SiPostman />,
    name: "Postman",
    use: "API testing",
    tone: "bg-brand-violet",
  },
  {
    icon: <SiJira />,
    name: "Jira",
    use: "Bug tracking",
    tone: "bg-brand-pink",
  },
  {
    icon: <SiTestrail />,
    name: "TestRail",
    use: "Test cases",
    tone: "bg-brand-yellow",
  },
];

function Tools() {
  return (
    <section id="skills" className="border-y border-border bg-surface">
      <div className="wrap px-5 py-14 sm:py-16 md:px-8 md:py-20">
        <div className="mb-8 text-center md:text-left">
          <p className="mb-2 text-xs font-bold uppercase text-brand-pink">
            Bugs Hunting Tools
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            My Toolkit
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <article
              key={tool.name}
              className="border-2 flex flex-col justify-center items-center border-ink bg-card p-5 shadow-raised"
            >
              <span
                className={`grid size-15 place-items-center border-2 border-ink text-[30px] font-bold text-ink ${tool.tone}`}
                aria-hidden="true"
              >
                {tool.icon}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">
                {tool.name}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{tool.use}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tools;
