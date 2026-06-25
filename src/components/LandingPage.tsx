import { useState } from "react";

interface Props {
  onStart: (rating: number) => void;
}

export default function LandingPage({ onStart }: Props) {
  const [rating, setRating] = useState(5);

  const handleClick = () => {
    onStart(rating);
  };

  return (
    <>
      {/* Hero section — fills viewport */}
      <section className="relative z-10 mx-auto flex min-h-svh w-full max-w-3xl flex-col justify-center px-4 pt-24 pb-4">
        {/* Label */}
        <p className="text-accent font-mono text-xs tracking-[0.3em] uppercase opacity-0 animate-[fadeUp_0.6s_ease-out_0.1s_forwards]">
          <span className="bg-acid mr-2.5 inline-block size-2.5 align-middle" />
          原学浓度核实测试
        </p>

        {/* Hero */}
        <h1
          className="mt-5 text-[clamp(3.2rem,16vw,8rem)] leading-[0.9] font-bold tracking-tight opacity-0 animate-[fadeUp_0.6s_ease-out_0.2s_forwards]"
          aria-label="原神"
        >
          原神
        </h1>

        <p className="text-accent mt-1 text-[clamp(1.6rem,7vw,3.4rem)] leading-none font-bold tracking-tight opacity-0 animate-[fadeUp_0.6s_ease-out_0.3s_forwards]">
          浓度测试 · 原学篇
        </p>

        <p className="text-paper/80 mt-7 max-w-xl text-base leading-relaxed md:text-lg opacity-0 animate-[fadeUp_0.6s_ease-out_0.4s_forwards]">
          30 道原神背景故事题，从魔神战争到坎瑞亚灾变、
          从天理与降临者到愚人众十一执行官——
          <span className="text-paper">看穿谁真的刷过世界任务，谁只会在弹幕刷「原神启动」。</span>
          <span className="text-dim">
            {" "}
            不考抽卡、不考配队、不考强度——奥罗巴斯为什么主动赴死？<br />
            坎瑞亚的诅咒分几种？大慈树王是怎么消失的？
            <br />
            每题附详细解析，做完你就是旅行者里的原学家。
          </span>
        </p>

        <div className="text-dim mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-wider uppercase opacity-0 animate-[fadeUp_0.6s_ease-out_0.5s_forwards]">
          <span>30 题</span>
          <span className="text-line">·</span>
          <span>魔神战争 · 坎瑞亚 · 天理 · 愚人众 · 角色故事 · 世界观</span>
        </div>

        {/* Rating card */}
        <div className="border-line bg-ink-2/40 mt-9 border p-5 backdrop-blur-sm md:p-6 opacity-0 animate-[fadeUp_0.6s_ease-out_0.6s_forwards]">
          <p className="text-paper text-sm font-medium md:text-base">
            开测前先吹一句：你觉得自己对原神背景故事有多懂？
          </p>
          <p className="text-dim mt-1 font-mono text-[11px]">
            （派蒙会在结果页拿它跟你的真实分数对一对）
          </p>

          {/* Slider */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-dim mb-2">
              <span>1 · 刚出蒙德</span>
              <span>10 · 原学博士</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-center mt-1">
              <span className="text-acid font-mono text-2xl font-bold">{rating}</span>
            </div>
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={handleClick}
          className="bg-acid text-night mt-6 w-full py-3 font-mono text-sm font-bold tracking-[0.2em] uppercase transition-all hover:shadow-[0_0_0_1.5px_var(--color-accent),0_16px_48px_-16px_var(--color-accent)]"
        >
          开始测试
        </button>
      </section>

      {/* Footer — scrollable area below hero */}
      <footer className="relative z-10 border-line border-t px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-accent font-mono text-xs tracking-[0.3em] uppercase mb-4">
            NAGI STUDIO 风格致敬
          </p>
          <p className="text-dim text-sm leading-relaxed max-w-md mx-auto">
            30 题原学基础，每题附剧情解析。不考抽卡·考剧情。
            <br />
            题目来自公开设定与任务文本，欢迎勘误补题。
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <a
              href="https://github.com/nagi-studio/ai-jiahao"
              target="_blank"
              rel="noreferrer"
              className="text-dim hover:text-accent font-mono text-xs underline transition-colors"
            >
              GitHub 题库
            </a>
            <span className="text-line">·</span>
            <span className="text-dim font-mono text-xs">© 2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
