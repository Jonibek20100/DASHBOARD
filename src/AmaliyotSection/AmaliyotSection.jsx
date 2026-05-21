import React, { useState } from "react";
import { FaCode, FaLink, FaRocket } from "react-icons/fa";
import "../App.css";
export default function AmaliyotSection({ students, user, onSave }) {
  const [vercelLink, setVercelLink] = useState("");
  const [fullName, setFullName] = useState(user?.fullname || "JONIBEK DEV");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!vercelLink.trim()) return;

    // 6 dan 10 gacha bo'lgan daxshat tasodifiy ball generatsiyasi
    const randomBall = parseFloat((Math.random() * (10 - 6) + 6).toFixed(1));
    let updatedStudents = [...students];
    const index = updatedStudents.findIndex(s => s.fullname.toLowerCase() === fullName.toLowerCase());

    if (index > -1) {
      updatedStudents[index] = {
        ...updatedStudents[index],
        vercelLink: vercelLink,
        amaliyotBall: randomBall,
        umumiyBall: (updatedStudents[index].testBall || 0) + randomBall
      };
    } else {
      updatedStudents.push({
        id: Date.now(),
        fullname: fullName,
        course: user?.course || "React",
        vercelLink: vercelLink,
        amaliyotBall: randomBall,
        testBall: 0,
        umumiyBall: randomBall
      });
    }

    onSave(updatedStudents);
    setIsSubmitted(true);
  };

  return (
    <div className="premium-card p-6 max-w-md mx-auto animate-fade-in" style={{ background: "rgba(13, 20, 38, 0.4)" }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center text-lg">
          <FaCode />
        </div>
        <div>
          <h3 className="text-base font-bold text-white leading-none">Amaliyot imtihoni</h3>
          <p className="text-[11px] text-gray-400 mt-1">Vercel platformasiga yuklangan loyiha linkini yuboring</p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="text-center py-6 space-y-3">
          <div className="text-3xl text-emerald-400">🚀</div>
          <p className="text-emerald-400 font-bold text-sm">Amaliyot muvaffaqiyatli yuborildi!</p>
          <p className="text-xs text-gray-400">Natijangiz "Baholarim" oynasiga muvaffaqiyatli qo'shildi.</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-xs text-cyan-400 underline bg-transparent border-none cursor-pointer mt-2"
          >
            Yana topshirish
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">To'liq ism familiyangiz</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-xs text-white focus:border-cyan-400 outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Loyiha Vercel Havolasi (Link)</label>
            <div className="relative">
              <input 
                type="url" 
                placeholder="https://my-app.vercel.app"
                value={vercelLink}
                onChange={(e) => setVercelLink(e.target.value)}
                className="w-full bg-white/5 border border-white/10 p-3 pl-9 rounded-xl text-xs text-white focus:border-cyan-400 outline-none transition-all placeholder:text-gray-600"
                required
              />
              <FaLink className="absolute left-3 top-3.5 text-gray-500 text-xs" />
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black rounded-xl text-xs uppercase tracking-widest transition-all hover:opacity-90 active:scale-[0.99]">
            Loyiha Linkini Tekshirishga Yuborish
          </button>
        </form>
      )}
    </div>
  );
}