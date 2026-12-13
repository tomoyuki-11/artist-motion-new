// "use client"; // ← 次回公演時にカウントダウンを復元する際は有効化してください

// import { useState, useEffect } from "react"; // ← CountdownBadge で使用
// import { AnimatedSection } from "@/components/AnimatedSection"; // ← 次回公演時に復元
// import { CrossFadeBackground } from "@/components/CrossFadeBackground"; // ← クロスフェードに戻す場合は復元
import { AutoplayVideo } from "@/components/AutoplayVideo";

/* ↓ 次回公演時に復元してください（"use client" と useState/useEffect のインポートも戻すこと）
function CountdownBadge() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const calc = () => {
      const eventDate = new Date("2026-09-20T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diff = Math.ceil(
        (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      );
      setDaysLeft(diff);
    };

    calc();

    const now = new Date();
    const msUntilMidnight =
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() -
      now.getTime();
    const timeout = setTimeout(calc, msUntilMidnight);

    return () => clearTimeout(timeout);
  }, []);

  if (daysLeft === null || daysLeft < 0) return null;
  if (daysLeft === 0) {
    return (
      <div className="inline-block bg-white/90 text-slate-900 px-6 py-3 rounded-full font-bold text-xl font-koen mt-6">
        本日開演！
      </div>
    );
  }

  return (
    <div className="mt-6 mb-8 flex flex-col items-center gap-1">
      <p className="text-white/80 text-sm font-koen">開演まで</p>
      <div className="flex items-end gap-2">
        <span className="text-6xl md:text-7xl font-bold text-white leading-none font-koen">
          {daysLeft}
        </span>
        <span className="text-2xl text-white/90 pb-1 font-koen">日</span>
      </div>
    </div>
  );
}
*/

export function KoenOshiraseSection() {
  return (
    <section className="relative w-full overflow-hidden bg-slate-900" style={{ marginBottom: "-1px" }}>
      {/* <CrossFadeBackground /> ← クロスフェードに戻す場合は復元 */}

      {/* 移転のお知らせ */}
      <div className="container max-w-5xl py-8 md:py-12 text-center">
        <p className="text-base md:text-2xl font-bold text-white leading-relaxed font-koen">
          丹波市山南町器械体操教室と風舞流曲技太鼓は
          <br className="md:hidden" />
          円応教、五法閣ホールに移転しました。
        </p>
      </div>

      {/* 動画（900x720 の比率で高さ固定） */}
      <div className="mx-auto w-full md:max-w-3xl md:pb-12">
        <div className="relative w-full" style={{ paddingTop: "80%" }}>
          <AutoplayVideo
            src="/videos/ennokyo_taiso.mp4"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ↓ 次回公演時に復元してください
      <div className="relative z-10 container max-w-5xl">
        <AnimatedSection animation="fade-up-lg" className="text-center">
          <div className="accent-line bg-white/90 mb-6 mx-auto" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white tracking-tight font-koen">
            公演のお知らせ
          </h2>
          <p className="text-lg md:text-xl text-white/90 font-koen">
            次回公演が決定次第、こちらにてお知らせいたします。
          </p>
        </AnimatedSection>
      </div>
      */}
    </section>
  );
}
