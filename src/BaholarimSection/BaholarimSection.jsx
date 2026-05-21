import React, { useState } from "react";
import { FaGraduationCap, FaLink, FaAward, FaMedal } from "react-icons/fa";
import "../App.css";
export default function BaholarimSection({ students }) {
  const [selected, setSelected] = useState(null);

  // Diagrammadagi shartlar bo'yicha mukofot tizimi
  const checkCertificate = (total) => {
    if (total >= 18) return { title: "Oltin (Daraja A+)", color: "#fbbf24", bg: "rgba(251, 191, 36, 0.05)" };
    if (total >= 14) return { title: "Kumush (Daraja B)", color: "#94a3b8", bg: "rgba(148, 163, 184, 0.05)" };
    if (total >= 10) return { title: "Bronza (Daraja C)", color: "#b45309", bg: "rgba(180, 83, 9, 0.05)" };
    return { title: "Sertifikat berilmagan", color: "#f87171", bg: "rgba(248, 113, 113, 0.05)" };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      {/* 1. TALABALAR RO'YXATI */}
      <div className="md:col-span-1 space-y-2.5">
        <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Imtihon topshirganlar</h4>
        {students.length === 0 ? (
          <p className="text-xs text-gray-500 italic p-4 premium-card text-center">Hozircha natijalar yo'q</p>
        ) : (
          students.map(s => (
            <div 
              key={s.id}
              onClick={() => setSelected(s)}
              className={`p-4 premium-card cursor-pointer border transition-all flex justify-between items-center ${
                selected?.id === s.id ? "border-cyan-500 bg-cyan-500/5 shadow-md shadow-cyan-500/5" : "border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 text-cyan-400 font-bold text-xs flex items-center justify-center border border-white/5">
                  {s.fullname.charAt(0)}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white leading-none mb-1">{s.fullname}</h5>
                  <span className="text-[9px] text-gray-500">{s.course}</span>
                </div>
              </div>
              <span className="text-xs font-black text-white">{s.umumiyBall || 0} ball</span>
            </div>
          ))
        )}
      </div>

      {/* 2. ALOHIDA SAHIFA / DETALLAR CO'RINISHI */}
      <div className="md:col-span-2">
        {selected ? (
          <div className="premium-card p-6 space-y-6 border-white/5" style={{ background: "rgba(11, 19, 41, 0.5)" }}>
            <div className="flex justify-between items-start border-b border-white/5 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center text-xl text-slate-950 font-black">
                  {selected.fullname.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selected.fullname}</h3>
                  <span className="text-xs text-cyan-400 font-medium">{selected.course} kursi talabasi</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-center">
                <span className="text-[9px] text-gray-500 block uppercase font-bold">Umumiy To'plangan Ball</span>
                <span className="text-base font-black text-white">{selected.umumiyBall || 0} / 20</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] text-gray-500 block uppercase font-bold">Yuborilgan Amaliyot Linki</span>
                {selected.vercelLink ? (
                  <a href={selected.vercelLink} target="_blank" rel="noreferrer" className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1.5 mt-1">
                    <FaLink size={10} /> {selected.vercelLink}
                  </a>
                ) : (
                  <span className="text-xs text-red-400/80 mt-1 block">Amaliyot ishi topshirilmagan</span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Amaliyot (Loyiha) Bali</span>
                  <span className="text-sm font-bold text-emerald-400 block mt-1">{selected.amaliyotBall || 0} / 10 Ball</span>
                </div>
                <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5">
                  <span className="text-[10px] text-gray-500 block uppercase font-bold">Nazariy Test Bali</span>
                  <span className="text-sm font-bold text-purple-400 block mt-1">{selected.testBall || 0} / 10 Ball</span>
                </div>
              </div>

              {/* Sertifikat holati */}
              <div 
                className="p-4 rounded-xl border flex justify-between items-center transition-all"
                style={{ 
                  backgroundColor: checkCertificate(selected.umumiyBall || 0).bg,
                  borderColor: checkCertificate(selected.umumiyBall || 0).color + "30"
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl" style={{ color: checkCertificate(selected.umumiyBall || 0).color }}>
                    <FaMedal />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Sertifikat holati unvoni</span>
                    <span className="text-xs font-extrabold block mt-0.5" style={{ color: checkCertificate(selected.umumiyBall || 0).color }}>
                      {checkCertificate(selected.umumiyBall || 0).title}
                    </span>
                  </div>
                </div>
                <FaAward className="text-gray-700 text-xl" />
              </div>
            </div>
          </div>
        ) : (
          <div className="premium-card p-12 text-center text-gray-500 text-xs italic">
            Imtihon hisobotlarini batafsil (alohida sahifada) ko'rish uchun chap ro'yxatdan talabani tanlang.
          </div>
        )}
      </div>
    </div>
  );
}