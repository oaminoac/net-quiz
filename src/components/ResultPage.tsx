import { useState } from "react";
import type { AnswerRecord } from "../types";

interface Props {
  answers: AnswerRecord[];
  selfRating: number;
  onRestart: () => void;
}

const tiers = [
  { min: 90, label: "原学博士", emoji: "🎓", roast: "坎瑞亚、天理、降临者你全理清了——已经是提瓦特历史系优秀毕业生。", color: "text-acid" },
  { min: 75, label: "剧情考据人", emoji: "📜", roast: "大部分细节你都注意到了，原学水平能跟人正经聊上一个小时不露怯。", color: "text-acid" },
  { min: 60, label: "主线通关玩家", emoji: "⚔️", roast: "主线剧情你肯定看完了，但支线和世界任务里的细节还需要补。", color: "text-amber" },
  { min: 45, label: "跳过剧情选手", emoji: "⏭️", roast: "你大概是那种疯狂点空格过剧情的人——有些重大设定已经在对话里了。", color: "text-amber" },
  { min: 30, label: "二创入坑", emoji: "🎨", roast: "你对角色的认知可能来自同人图和短视频。建议把主线从头到尾补一遍。", color: "text-dim" },
  { min: 15, label: "云玩家", emoji: "☁️", roast: "知道几个角色名字，听过几首战斗曲——但这跟真正了解提瓦特是两回事。", color: "text-dim" },
  { min: 0,  label: "刚出蒙德城", emoji: "🐣", roast: "你甚至可能不知道璃月在哪。不过没关系——谁不是从蒙德出发的呢？", color: "text-danger" },
];

const roastPool = [
  "你吹了 {self} 分，实际 {score} 分，差了 {delta} 分——派蒙听了摇头。",
  "自评 {self}/10，真实 {score}——温迪会说：'欸嘿，好像不太对？'",
  "钟离锐评：'契约之外，尚有自知之明。你这份自评，恐怕要再议。'",
  "纳西妲温柔地说：'知识不在多少，在诚实。你高估了自己 {delta} 分呢。'",
  "雷电影沉默片刻：'你对自己的评估…需要重启。'",
  "八重神子轻笑：'哎呀呀，小可爱——差了 {delta} 分呢，要不要考虑来鸣神大社求个签？'",
  "阿贝多冷静地记录：'实验对象自我认知偏差 {delta} 分，建议重新校准…开玩笑的。'",
  "你比你吹的低调多了嘛——实际比自评高了 {delta} 分。真人不露相啊。",
  "谦虚过头了，实际比你预估的高出 {delta} 分——蒙德人朴实的美德。",
];

export default function ResultPage({
  answers,
  selfRating,
  onRestart,
}: Props) {
  const [copied, setCopied] = useState(false);
  const correct = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const score = Math.round((correct / total) * 100);
  const tier = tiers.find((t) => score >= t.min) ?? tiers[tiers.length - 1];
  const delta = score - selfRating * 10;

  const roast =
    delta >= 0
      ? roastPool[roastPool.length - 2 + Math.floor(Math.random() * 2)]
      : roastPool[Math.floor(Math.random() * (roastPool.length - 2))];

  const roastText = roast
    .replace("{self}", String(selfRating))
    .replace("{score}", String(score))
    .replace("{delta}", String(Math.abs(delta)));

  const handleShare = async () => {
    const text = `【原神浓度测试】${score} 分 · ${tier.emoji} ${tier.label}\n${correct}/${total} 正确 · 自评 ${selfRating}/10\n${tier.roast}\n来测测你有多懂原神 →`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { }
  };

  return (
    <section className="relative z-10 mx-auto w-full max-w-2xl px-4 pt-24 pb-16 text-center">
      <p className="text-accent font-mono text-xs tracking-[0.3em] uppercase opacity-0 animate-[fadeUp_0.6s_ease-out_forwards]">
        测试结果
      </p>

      <h1
        className={`${tier.color} mt-4 text-[clamp(4rem,16vw,8rem)] leading-none font-bold opacity-0 animate-[fadeUp_0.6s_ease-out_0.1s_forwards]`}
      >
        {score}
      </h1>
      <p className="text-dim font-mono text-xs mt-[-0.5rem] opacity-0 animate-[fadeUp_0.6s_ease-out_0.15s_forwards]">
        / 100
      </p>

      <div className="opacity-0 animate-[fadeUp_0.6s_ease-out_0.2s_forwards]">
        <p className="text-paper mt-3 text-2xl font-bold">
          {tier.emoji} {tier.label}
        </p>
        <p className="text-dim mt-2 text-sm max-w-sm mx-auto leading-relaxed">
          {tier.roast}
        </p>
      </div>

      <div className="border-l-2 border-acid/50 bg-ink-2/40 mt-6 p-4 text-left opacity-0 animate-[fadeUp_0.6s_ease-out_0.3s_forwards]">
        <p className="text-accent font-mono text-xs tracking-wider uppercase mb-1">
          {delta >= 0 ? "派蒙吃惊" : "派蒙摇头"}
        </p>
        <p className="text-dim text-sm leading-relaxed">{roastText}</p>
      </div>

      <div className="border-line bg-ink-2/40 mt-6 border p-5 opacity-0 animate-[fadeUp_0.6s_ease-out_0.4s_forwards]">
        <div className="flex gap-1 h-3 mb-4">
          {answers.map((a, i) => (
            <div
              key={i}
              className={`flex-1 transition-colors duration-300 ${
                a.isCorrect ? "bg-acid" : "bg-line"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-acid font-mono text-2xl font-bold">{correct}</p>
            <p className="text-dim font-mono text-[10px] uppercase tracking-wider mt-1">正确</p>
          </div>
          <div>
            <p className="text-dim font-mono text-2xl font-bold">{total - correct}</p>
            <p className="text-dim font-mono text-[10px] uppercase tracking-wider mt-1">错误</p>
          </div>
          <div>
            <p className="text-amber font-mono text-2xl font-bold">{selfRating}<span className="text-dim text-sm">/10</span></p>
            <p className="text-dim font-mono text-[10px] uppercase tracking-wider mt-1">自评</p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-line">
          <div className="flex items-center justify-center gap-2">
            <span className="text-dim font-mono text-xs">自评 vs 实际</span>
            <span className="text-line">·</span>
            <span className={`font-mono text-xs font-bold ${delta >= 0 ? "text-acid" : "text-danger"}`}>
              {delta >= 0 ? "+" : ""}{delta}
            </span>
          </div>
          <div className="mt-2 flex gap-1 h-1.5 max-w-xs mx-auto">
            <div className="bg-amber h-full transition-all duration-700 rounded-l-full"
              style={{ width: `${(selfRating / 10) * 100}%` }} />
            <div className="bg-acid h-full transition-all duration-700 rounded-r-full"
              style={{ width: `${Math.max(0, score - selfRating * 10)}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-8 opacity-0 animate-[fadeUp_0.6s_ease-out_0.5s_forwards]">
        <p className="text-dim font-mono text-[10px] tracking-[0.2em] uppercase mb-3">
          甩给那个每版本剧情狂点空格的人
        </p>
        <button
          onClick={handleShare}
          className={`w-full py-3 font-mono text-sm font-bold tracking-[0.2em] uppercase transition-all ${
            copied ? "bg-acid text-night"
              : "bg-ink-2/60 border border-line text-accent hover:border-accent hover:text-acid"
          }`}
        >
          {copied ? "✓ 已复制" : "📋 复制分享文案"}
        </button>
        <p className="text-dim font-mono text-[9px] mt-2">
          文案已包含你的分数、人设和角色点评——直接粘贴到聊天框
        </p>
      </div>

      <button
        onClick={onRestart}
        className="border-line text-dim hover:border-accent hover:text-accent mt-8 w-full border py-3 font-mono text-xs tracking-[0.2em] uppercase transition-all"
      >
        再来一次
      </button>

      <p className="text-dim mt-12 font-mono text-[10px] tracking-wider uppercase">
        致敬 NAGI STUDIO · 题目来自公开设定 · 不考抽卡考剧情
      </p>
    </section>
  );
}
