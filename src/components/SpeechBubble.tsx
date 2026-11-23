import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  messages: string[];
  className?: string;
  delay?: number;
};

export default function SpeechBubble({ messages, className = "", delay = 2100 }: Props) {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    let alive = true;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;

    const typeMsg = (msg: string, pos: number) => {
      if (!alive) return;
      if (pos <= msg.length) {
        setText(msg.slice(0, pos));
        t = setTimeout(() => typeMsg(msg, pos + 1), 34 + Math.random() * 40);
      } else {
        t = setTimeout(() => eraseMsg(msg), 3400);
      }
    };
    const eraseMsg = (msg: string, pos = msg.length) => {
      if (!alive) return;
      if (pos >= 0) {
        setText(msg.slice(0, pos));
        t = setTimeout(() => eraseMsg(msg, pos - 1), 14);
      } else {
        i = (i + 1) % messages.length;
        t = setTimeout(() => typeMsg(messages[i], 1), 380);
      }
    };

    const boot = setTimeout(() => {
      if (!alive) return;
      setShow(true);
      typeMsg(messages[0], 1);
    }, delay);

    return () => {
      alive = false;
      clearTimeout(boot);
      clearTimeout(t);
    };
  }, [messages, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10, rotate: -4 }}
      animate={show ? { opacity: 1, scale: 1, y: 0, rotate: -2 } : {}}
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
      className={`bubble-tail rounded-2xl border-2 border-ink bg-white px-4 py-2.5 shadow-sticker-sm ${className}`}
      style={{ transformOrigin: "20% 100%" }}
    >
      <p className="min-h-7 min-w-40 font-hand text-2xl leading-none font-semibold whitespace-nowrap text-ink">
        {text}
        <span className="animate-caret ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-pink" />
      </p>
    </motion.div>
  );
}
