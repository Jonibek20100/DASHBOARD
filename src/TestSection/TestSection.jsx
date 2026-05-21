import React, { useState } from "react";
import { FaFileAlt, FaCheckCircle, FaUser } from "react-icons/fa";
import "../App.css";
export default function TestSection({ students, user, onSave }) {
  const [fullName, setFullName] = useState(user?.fullname || "JONIBEK DEV");
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  // Siz o'rganayotgan React va JS texnologiyalariga mos test savollari
  const testQuestions = [
    { id: 1, text: "1. Komponent qayta render bo'lganda o'zgaruvchi qiymatini saqlab qolish va renderga ta'sir qilmaslik uchun qaysi hook ishlatiladi?", options: ["a) useState", "b) useEffect", "c) useRef"], correct: "c" },
    { id: 2, text: "2. State (holat) o'zgarganda nima sodir bo'ladi?", options: ["a) Komponent o'chib ketadi", "b) Komponent qayta render (re-render) bo'ladi", "c) Hech narsa o'zgarmaydi"], correct: "b" }
  ];

  const handleSelectOption = (qId, optionChar) => {
    setAnswers({ ...answers, [qId]: optionChar });
  };

  const handleFinishTest = () => {
    let correctCount = 0;
    testQuestions.forEach(q => {
      if (answers[q.id] === q.correct) correctCount++;
    });

    // To'g'ri javoblarni 10 ballik tizimga o'tkazamiz (Har biri 5 balldan)
    const finalTestBall = correctCount * 5;
    setScore(finalTestBall);

    let updatedStudents = [...students];
    const index = updatedStudents.findIndex(s => s.fullname.toLowerCase() === fullName.toLowerCase());

    if (index > -1) {
      updatedStudents[index] = {
        ...updatedStudents[index],
        testBall: finalTestBall,
        umumiyBall: (updatedStudents[index].amaliyotBall || 0) + finalTestBall
      };
    } else {
      updatedStudents.push({
        id: Date.now(),
        fullname: fullName,
        course: user?.course || "React",
        vercelLink: "",
        amaliyotBall: 0,
        testBall: finalTestBall,
        umumiyBall: finalTestBall
      });
    }

    onSave(updatedStudents);
    setIsFinished(true);
  };

  return (
    <div className="premium-card p-6 max-w-md mx-auto animate-fade-in" style={{ background: "rgba(13, 20, 38, 0.4)" }}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center text-lg">
          <FaFileAlt />
        </div>
        <div>
          <h3 className="text-base font-bold text-white leading-none">Nazariy Modul Testi</h3>
          <p className="text-[11px] text-gray-400 mt-1">Har bir to'g'ri javob uchun 5 ball taqdim etiladi</p>
        </div>
      </div>

      {isFinished ? (
        <div className="text-center py-6 space-y-4">
          <div className="text-3xl text-purple-400"><FaCheckCircle className="inline" /></div>
          <p className="text-white font-bold text-sm">Imtihon Testi Yakunlandi!</p>
          <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
            <span className="text-[10px] text-gray-500 block uppercase font-bold">To'plangan Ball</span>
            <span className="text-2xl font-black text-purple-400">{score} / 10 Ball</span>
          </div>
          <button 
            onClick={() => { setIsFinished(false); setAnswers({}); }}
            className="w-full py-2.5 bg-white/5 border border-white/10 text-white rounded-xl text-xs font-bold hover:bg-white/10 transition-all"
          >
            Qayta topshirish (Urinish)
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Talaba F.I.SH</label>
            <div className="relative">
              <input 
                type="text" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
                className="w-full bg-white/5 border border-white/10 p-3 pl-9 rounded-xl text-xs text-white outline-none focus:border-purple-500 transition-all" 
              />
              <FaUser className="absolute left-3 top-3.5 text-gray-500 text-xs" />
            </div>
          </div>

          {testQuestions.map(q => (
            <div key={q.id} className="space-y-2 border-t border-white/5 pt-4">
              <p className="text-xs font-bold text-gray-200">{q.text}</p>
              <div className="flex flex-col gap-2">
                {q.options.map(opt => {
                  const char = opt.charAt(0);
                  const isSelected = answers[q.id] === char;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(q.id, char)}
                      className={`text-left p-3 rounded-xl text-xs font-medium transition-all border ${
                        isSelected 
                          ? "bg-purple-500/10 border-purple-500 text-purple-400 shadow-lg shadow-purple-500/5" 
                          : "bg-white/5 border-transparent text-gray-300 hover:bg-white/10"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button 
            onClick={handleFinishTest} 
            disabled={Object.keys(answers).length !== testQuestions.length}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-purple-500/10"
          >
            Testni Yakunlash va Baholash
          </button>
        </div>
      )}
    </div>
  );
}