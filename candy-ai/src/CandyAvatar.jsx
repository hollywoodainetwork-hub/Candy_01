import { useEffect, useState } from "react";

/** Lightweight animated Candy companion illustration; no external avatar service. */
export default function CandyAvatar({ speaking = false, listening = false, compact = false }) {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let close;
    const timer = setInterval(() => { setBlink(true); close = setTimeout(() => setBlink(false), 140); }, 3200 + Math.random() * 2200);
    return () => { clearInterval(timer); clearTimeout(close); };
  }, []);
  return <div className={`candy-avatar ${compact ? "compact" : ""} ${speaking ? "speaking" : ""} ${listening ? "listening" : ""}`} aria-label="Candy's animated avatar" role="img">
    <div className="avatar-aura"/><div className="avatar-hair-back"/>
    <svg className="avatar-face" viewBox="0 0 220 250" aria-hidden="true">
      <path className="face-neck" d="M84 174h52v42H84z"/>
      <path className="face-skin" d="M55 94Q52 28 110 28q58 0 55 66l-5 48q-7 44-50 50-43-6-50-50z"/>
      <path className="face-hair" d="M49 104Q29 20 107 13q77-3 68 83l-8 47-13-38-8-37q-37 16-79 1l-8 42-9 35z"/>
      <path className="face-ear" d="M54 112q-20-8-17 18t22 18M166 112q20-8 17 18t-22 18"/>
      <ellipse className="eye" cx="83" cy="111" rx="8" ry={blink ? 1 : 9}/><ellipse className="eye" cx="137" cy="111" rx="8" ry={blink ? 1 : 9}/>
      <path className="brow" d="M69 96q14-10 27 0M124 96q14-10 27 0"/>
      <path className="nose" d="M108 115l-5 22 11 2"/>
      <path className="mouth" d={speaking ? "M91 157q19 22 38 0q-19 25-38 0" : "M91 157q19 14 38 0"}/>
      <ellipse className="blush" cx="68" cy="143" rx="12" ry="6"/><ellipse className="blush" cx="152" cy="143" rx="12" ry="6"/>
      <path className="avatar-top" d="M37 249q9-52 73-52t73 52z"/>
      <path className="avatar-collar" d="M88 199l22 28 22-28-10-9h-24z"/>
      <circle className="avatar-pendant" cx="110" cy="237" r="5"/>
    </svg><div className="avatar-status">{listening ? "Listening…" : speaking ? "Speaking…" : "Here with you"}</div>
  </div>;
}