import { useState, useEffect } from "react";

function speak(text, rate = 0.85) {
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = rate;
  utter.lang = "en-US";
  speechSynthesis.speak(utter);
}

export default function WordCard({ word, onKnown, onUnknown, onNext, category }) {
  const [flipped, setFlipped] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    setFlipped(false);
    setAnswered(false);
    setLeaving(false);
    speak(word.word);
  }, [word.id]);

  useEffect(() => {
    if (flipped) speak(word.example, 0.75);
  }, [flipped]);

  const handleUnknown = () => {
    setFlipped(true);
    setAnswered(true);
    speak(word.word);
    onUnknown(word);
  };

  const handleKnown = () => {
    setLeaving(true);
    setTimeout(() => onKnown(word), 300);
  };

  const handleNext = () => {
    setLeaving(true);
    setTimeout(() => onNext(word), 300);
  };

  return (
    <div className="w-full max-w-md mx-auto" style={{ minHeight: 400 }}>
      <div className={`card-transition ${leaving ? "opacity-0 scale-95" : "opacity-100"}`}>
        <div
          onClick={() => !answered && setFlipped(!flipped)}
          className="relative bg-dark-800 border border-dark-600 rounded-2xl p-8 cursor-pointer
                     hover:border-accent/50 hover:glow-card card-transition min-h-[380px] flex flex-col
                     items-center justify-center text-center select-none"
        >
        <span className={`absolute top-3 left-3 px-2 py-0.5 rounded text-xs ${category === "high" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"}`}>
          {category === "high" ? "高频" : "核心"}
        </span>

        {(!flipped && !answered) ? (
          <div className="animate-fade-in-up">
            <p className="text-5xl font-bold text-white mb-4 tracking-wide">{word.word}</p>
            <p className="text-lg text-text-secondary mb-2">{word.phonetic}</p>
            <p className="text-sm text-accent-light mt-4">点击翻转查看释义</p>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <p className="text-2xl font-semibold text-accent-light mb-4">{word.meaning}</p>
            <div className="border-t border-dark-600 my-4 pt-4">
              <p className="text-text-primary text-base leading-relaxed">{word.example}</p>
              <p className="text-text-secondary text-sm mt-2">{word.exampleCn}</p>
            </div>
          </div>
        )}
      </div>

        {!answered ? (
          <div className="flex gap-4 mt-6">
            <button onClick={handleUnknown}
              className="flex-1 py-3 px-6 rounded-xl bg-dark-700 border border-dark-600
                         text-text-secondary hover:border-red-500/50 hover:text-red-400
                         card-transition font-medium cursor-pointer">
              不认识
            </button>
            <button onClick={handleKnown}
              className="flex-1 py-3 px-6 rounded-xl bg-accent hover:bg-accent-light
                         text-white font-medium card-transition shadow-lg shadow-accent-glow cursor-pointer">
              认识
            </button>
          </div>
        ) : (
          <div className="flex justify-center mt-6">
            <button onClick={handleNext}
              className="px-8 py-3 rounded-xl bg-accent hover:bg-accent-light
                         text-white font-medium card-transition shadow-lg shadow-accent-glow cursor-pointer">
              下一个
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
