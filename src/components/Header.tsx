import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="border-line bg-ink/75 fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 md:h-16">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-[0.18em] uppercase"
        >
          <span className="bg-acid inline-block size-3" />
          原神浓度测试
          <span className="text-accent border-accent/40 ml-0.5 border px-1.5 py-0.5 text-[10px] leading-none tracking-[0.1em]">
            原学篇
          </span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
