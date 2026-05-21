import React, { useState, useEffect } from "react";
import "./App.css";

import Sidebar from "./Sidebar/Sidebar";
import Navbar from "./Navbar/Navbar";
import Table from "./Table/Table";
import img from './image.png'
import { 
  FaGraduationCap, 
  FaCode, 
  FaFileAlt,  
  FaUserPlus, 
  FaPaperPlane, 
  FaMoon, 
  FaSun, 
  FaTextHeight,
  FaUsers,
  FaAward,
  FaExclamationTriangle,
  FaCheckCircle
} from "react-icons/fa";

function App() {

  const [activeTab, setActiveTab] = useState("Dashboard");
  

  const [subTab, setSubTab] = useState("baholarim");


  const [theme, setTheme] = useState("dark"); 
  const [fontSize, setFontSize] = useState(14); 
  

  const [vercelLink, setVercelLink] = useState("");
  const [fullName, setFullName] = useState("JONIBEK DEV");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [testAnswers, setTestAnswers] = useState({});
  const [testFinished, setTestFinished] = useState(false);
  const [testScoreResult, setTestScoreResult] = useState(0);


  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentCourse, setNewStudentCourse] = useState("React");
  const [directorMessage, setDirectorMessage] = useState("");


  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("studentsList");
    return saved ? JSON.parse(saved) : [
      { id: 1, fullname: "Jonibek Dev", course: "React", vercelLink: "./img", amaliyotBall: 9, testBall: 8, umumiyBall: 17 }
    ];
  });

  const statsStudents = Array.from({ length: 105 }).map((_, index) => {
    const id = index + 1;
    const names = ["Diyorbek", "Sardor", "Asadbek", "Shahzod", "Jasur", "Abdurahmon", "Bekzod", "Iskandar", "Xurshid", "Jahongir"];
    const currentName = `${names[index % names.length]} ${String.fromCharCode(65 + (index % 26))}.`;
    
    let foiz = Math.floor(((id * 7) % 131) + 25);
    if (id === 1) foiz = 150; 
    if (id === 12) foiz = 30;  

    let chorakBaho = "5";
    if (foiz < 30) chorakBaho = "2";
    else if (foiz < 60) chorakBaho = "3";
    else if (foiz < 90) chorakBaho = "4";

    return { id, fullname: currentName, foiz, chorakBaho };
  });

  const kickedCount = statsStudents.filter(s => s.foiz < 30).length;

  useEffect(() => {
    localStorage.setItem("studentsList", JSON.stringify(students));
  }, [students]);



  const totalDashboardStudents = 150 + students.length;      // 150+ talaba ko'rsatish uchun
  const submittedProjects = 50 + students.filter(s => s.vercelLink).length; // 50+ loyiha uchun
  const certifiedStudents = 24 + students.filter(s => s.umumiyBall >= 10).length; // 24+ sertifikat uchun
  const zeroBallStudents = statsStudents.filter(s => s.foiz < 30).length + students.filter(s => (s.umumiyBall || 0) === 0).length;

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const newSt = {
      id: Date.now(),
      fullname: newStudentName,
      course: newStudentCourse,
      vercelLink: "",
      amaliyotBall: 0,
      testBall: 0,
      umumiyBall: 0
    };

    setStudents([newSt, ...students]);
    alert(`${newStudentName} muvaffaqiyatli guruhga qo'shildi!`);
    setNewStudentName("");
  };

  //  : Direktorga ariza yuborish
  const handleSendRequest = (e) => {
    e.preventDefault();
    if (!directorMessage.trim()) return;

    alert("Ariza direktorga muvaffaqiyatli yuborildi! Tez orada ko'rib chiqiladi.");
    setDirectorMessage("");
  };

  const getCertificateStatus = (total) => {
    if (total >= 18) return "Oltin (Daraja A+)";
    if (total >= 14) return "Kumush (Daraja B)";
    if (total >= 10) return "Bronza (Daraja C)";
    return "Sertifikat uchun ball yetarli emas";
  };

  // AMALIYOT TOPSHIRISH
  const handleAmaliyotSubmit = (e) => {
    e.preventDefault();
    if (!vercelLink.trim()) return;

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
        course: "React",
        vercelLink: vercelLink,
        amaliyotBall: randomBall,
        testBall: 0,
        umumiyBall: randomBall
      });
    }

    setStudents(updatedStudents);
    alert(`Amaliyot muvaffaqiyatli topshirildi! Bahongiz: ${randomBall} ball`);
    setVercelLink("");
    setSubTab("baholarim");
  };

  // TESTNI YAKUNLASH
  const handleTestFinish = () => {
    let correct = 0;
    if (testAnswers[1] === "b") correct++;
    if (testAnswers[2] === "b") correct++;

    const finalTestBall = correct * 5;
    setTestScoreResult(finalTestBall);
    setTestFinished(true);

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
        course: "React",
        vercelLink: "",
        amaliyotBall: 0,
        testBall: finalTestBall,
        umumiyBall: finalTestBall
      });
    }

    setStudents(updatedStudents);
  };

  // Global stil sozlamalari
  const appStyle = {
    
    background: theme === "dark" ? "#0a0f1d" : "#f3f4f6",
    color: theme === "dark" ? "#ffffff" : "#1f2937",
    transition: "all 0.3s ease"
  };

  return (
    <div className={`app ${theme}`} style={appStyle}>
      {/* 1. SIDEBAR */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} fontSize={fontSize} />

      <div className="main">
        {/* 2. NAVBAR */}
        <Navbar />


        {activeTab === "Dashboard" && (
          <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
            
            {/* Dinamik Premium Kartalar To'plami */}
            <div className="top-cards" style={{ display: "flex", gap: "15px", marginBottom: "25px", height: "auto", flexWrap: "wrap" }}>
              
              <div className="card" style={{ flex: "1", minWidth: "200px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "4px solid #00d2ff" }}>
                <div>
                  <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>UMUMIY TALABALAR</span>
                  <h2 style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "900", color: "inherit" }}>{totalDashboardStudents} ta</h2>
                  <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>Guruhdagi jami faol o'quvchilar</p>
                </div>
                <div style={{ fontSize: "28px", color: "#00d2ff", opacity: "0.8" }}><FaUsers /></div>
              </div>

              <div className="card" style={{ flex: "1", minWidth: "200px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "4px solid #10b981" }}>
                <div>
                  <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>LOYIHA TOPSHIRGANLAR</span>
                  <h2 style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "900", color: "#10b981" }}>{submittedProjects} ta</h2>
                  <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>Vercel havolasi mavjudlar</p>
                </div>
                <div style={{ fontSize: "28px", color: "#10b981", opacity: "0.8" }}><FaCheckCircle /></div>
              </div>

              <div className="card" style={{ flex: "1", minWidth: "200px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "4px solid #8b5cf6" }}>
                <div>
                  <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>SERTIFIKATGA LOYIQLAR</span>
                  <h2 style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "900", color: "#8b5cf6" }}>{certifiedStudents} ta</h2>
                  <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>Balli 10 dan yuqori bo'lganlar</p>
                </div>
                <div style={{ fontSize: "28px", color: "#8b5cf6", opacity: "0.8" }}><FaAward /></div>
              </div>

              <div className="card" style={{ flex: "1", minWidth: "200px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "4px solid #ef4444" }}>
                <div>
                  <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>IMTIHON TOPSHIRMAGANLAR</span>
                  <h2 style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "900", color: "#ef4444" }}>{zeroBallStudents} ta</h2>
                  <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>Hozirda 0 ball turganlar</p>
                </div>
                <div style={{ fontSize: "28px", color: "#ef4444", opacity: "0.8" }}><FaExclamationTriangle /></div>
              </div>

            </div>

            {/* Asosiy Talabalar Ro'yxati Jadvali */}
            <div className="card" style={{ padding: "20px" }}>
              <div style={{ marginBottom: "15px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "10px" }}>
                <h3 style={{ margin: 0, fontSize: "16px" }}>Asosiy Guruh Talabalari Kontingenti</h3>
                <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>Yangi qo'shilgan va joriy amaliyot o'tayotgan o'quvchilar nazorati</p>
              </div>
              <Table students={students} />
            </div>

          </div>
        )}

        {/* --- B. IMTIHON BOSILGANDA --- */}
        {activeTab === "Imtihon" && (
          <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
            <div className="top-cards" style={{ display: "flex", gap: "15px", marginBottom: "25px", height: "auto" }}>
              <div className={`card ${subTab === "baholarim" ? "active" : ""}`} style={{ cursor: "pointer", padding: "15px", display: "flex", alignItems: "center", gap: "10px", flex: "1", justifyContent: "center", border: subTab === "baholarim" ? "1px solid #00d2ff" : "1px solid rgba(255,255,255,0.05)" }} onClick={() => setSubTab("baholarim")}>
                <FaGraduationCap /> <span>BAHOLARIM</span>
              </div>
              <div className={`card ${subTab === "amaliyot" ? "active" : ""}`} style={{ cursor: "pointer", padding: "15px", display: "flex", alignItems: "center", gap: "10px", flex: "1", justifyContent: "center", border: subTab === "amaliyot" ? "1px solid #00d2ff" : "1px solid rgba(255,255,255,0.05)" }} onClick={() => setSubTab("amaliyot")}>
                <FaCode /> <span>AMALIYOT</span>
              </div>
              <div className={`card ${subTab === "test" ? "active" : ""}`} style={{ cursor: "pointer", padding: "15px", display: "flex", alignItems: "center", gap: "10px", flex: "1", justifyContent: "center", border: subTab === "test" ? "1px solid #00d2ff" : "1px solid rgba(255,255,255,0.05)" }} onClick={() => setSubTab("test")}>
                <FaFileAlt /> <span>TEST</span>
              </div>
            </div>

            <div>
              {subTab === "baholarim" && (
                <div style={{ display: "flex", gap: "20px", width: "100%", flexWrap: "wrap" }}>
                  <div style={{ flex: "1", minWidth: "260px" }}>
                    <h4 style={{ color: "#9ca3af", fontSize: "11px", marginBottom: "10px" }}>TALABALAR</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {students.map(st => (
                        <div key={st.id} className="card" style={{ padding: "15px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", border: selectedStudent?.id === st.id ? "1px solid #00d2ff" : "1px solid rgba(255,255,255,0.05)", background: selectedStudent?.id === st.id ? "rgba(0, 210, 255, 0.02)" : "" }} onClick={() => setSelectedStudent(st)}>
                          <div>
                            <p style={{ margin: 0, fontWeight: "bold" }}>{st.fullname}</p>
                            <span style={{ fontSize: "11px", color: "#6b7280" }}>{st.course}</span>
                          </div>
                          <span style={{ fontWeight: "bold", color: "#00d2ff" }}>{st.umumiyBall || 0} b</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ flex: "2", minWidth: "320px" }}>
                    {selectedStudent ? (
                      <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "10px" }}>
                          <div>
                            <h3 style={{ margin: 0 }}>{selectedStudent.fullname}</h3>
                            <p style={{ margin: "3px 0 0 0", color: "#00d2ff" }}>{selectedStudent.course} kursi</p>
                          </div>
                          <div style={{ background: "rgba(255,255,255,0.02)", padding: "8px 15px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.05)" }}>
                            <span style={{ fontSize: "10px", color: "#6b7280", display: "block" }}>UMUMIY BALL</span>
                            <span style={{ fontWeight: "900" }}>{selectedStudent.umumiyBall || 0} / 20</span>
                          </div>
                        </div>

                        <div style={{ background: "rgba(0,0,0,0.15)", padding: "12px", borderRadius: "10px" }}>
                          <span style={{ fontSize: "10px", color: "#6b7280", display: "block" }}>VERCEL LINK</span>
                          {selectedStudent.vercelLink ? (
                            <a href={selectedStudent.vercelLink} target="_blank" rel="noreferrer" style={{ color: "#00d2ff", textDecoration: "underline" }}>
                              {selectedStudent.vercelLink}
                            </a>
                          ) : <span style={{ color: "#ef4444" }}>Topshirilmagan</span>}
                        </div>

                        <div style={{ display: "flex", gap: "15px" }}>
                          <div style={{ flex: "1", background: "rgba(0,0,0,0.15)", padding: "12px", borderRadius: "10px" }}>
                            <span style={{ fontSize: "10px", color: "#6b7280", display: "block" }}>AMALIYOT BALI</span>
                            <span style={{ fontWeight: "bold", color: "#10b981" }}>{selectedStudent.amaliyotBall || 0} / 10</span>
                          </div>
                          <div style={{ flex: "1", background: "rgba(0,0,0,0.15)", padding: "12px", borderRadius: "10px" }}>
                            <span style={{ fontSize: "10px", color: "#6b7280", display: "block" }}>TEST BALI</span>
                            <span style={{ fontWeight: "bold", color: "#8b5cf6" }}>{selectedStudent.testBall || 0} / 10</span>
                          </div>
                        </div>

                        <div style={{ background: "rgba(255,255,255,0.01)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(0,210,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <span style={{ fontSize: "10px", color: "#6b7280", display: "block" }}>SERTIFIKAT STATUSI</span>
                            <span style={{ fontWeight: "bold" }}>{getCertificateStatus(selectedStudent.umumiyBall || 0)}</span>
                          </div>
                          <span>🎓</span>
                        </div>
                      </div>
                    ) : (
                      <div className="card" style={{ padding: "30px", textAlign: "center", color: "#6b7280" }}>
                        Talabani tanlab uning natijalarini ko'rishingiz mumkin.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {subTab === "amaliyot" && (
                <div className="card" style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
                  <h3 style={{ margin: "0 0 15px 0" }}>Loyiha topshirish</h3>
                  <form onSubmit={handleAmaliyotSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit" }} placeholder="F.I.SH" required />
                    <input type="url" placeholder="https://vercel-link.app" value={vercelLink} onChange={(e) => setVercelLink(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit" }} required />
                    <button type="submit" style={{ width: "100%", padding: "10px", background: "#00d2ff", color: "#000", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>YUBORISH</button>
                  </form>
                </div>
              )}

              {subTab === "test" && (
                <div className="card" style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
                  <h3 style={{ margin: "0 0 15px 0" }}>Nazariy Test</h3>
                  {testFinished ? (
                    <div style={{ textAlign: "center", padding: "15px 0" }}>
                      <p style={{ color: "#10b981", fontWeight: "bold" }}>✓ Test yakunlandi!</p>
                      <h2 style={{ margin: "5px 0" }}>To'plangan ball: {testScoreResult} / 10</h2>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                      <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit" }} />
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "10px" }}>
                        <p style={{ color: "inherit", marginBottom: "8px" }}>React-da holatni saqlash uchun qaysi hook ishlatiladi?</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          {["a) useEffect", "b) useState", "c) useRef"].map(opt => (
                            <button key={opt} type="button" onClick={() => setTestAnswers({ ...testAnswers, 1: opt.charAt(0) })} style={{ textAlign: "left", padding: "10px", background: testAnswers[1] === opt.charAt(0) ? "rgba(0,210,255,0.1)" : "rgba(255,255,255,0.01)", border: testAnswers[1] === opt.charAt(0) ? "1px solid #00d2ff" : "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "inherit", cursor: "pointer" }}>{opt}</button>
                          ))}
                        </div>
                      </div>
                      <button onClick={handleTestFinish} disabled={!testAnswers[1]} style={{ width: "100%", padding: "10px", background: "#8b5cf6", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", opacity: !testAnswers[1] ? "0.4" : "1" }}>TESTNI YAKUNLASH</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- C. STATS BOSILGANDA --- */}
        {activeTab === "Stats" && (
          <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
            <div className="top-cards" style={{ display: "flex", gap: "15px", marginBottom: "25px", height: "auto" }}>
              <div className="card" style={{ flex: "1", padding: "20px", borderLeft: "4px solid #10b981" }}>
                <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>MAKSIMAL REYTING</span>
                <h2 style={{ margin: "5px 0 0 0", color: "#10b981", fontSize: "24px", fontWeight: "900" }}>150%</h2>
                <p style={{ margin: "3px 0 0 0", fontSize: "10px", color: "#9ca3af" }}>Eng yuqori ko'rsatkich</p>
              </div>
              <div className="card" style={{ flex: "1", padding: "20px", borderLeft: "4px solid #f59e0b" }}>
                <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>MINIMAL REYTING</span>
                <h2 style={{ margin: "5px 0 0 0", color: "#f59e0b", fontSize: "24px", fontWeight: "900" }}>30%</h2>
                <p style={{ margin: "3px 0 0 0", fontSize: "10px", color: "#9ca3af" }}>Kritik chegara</p>
              </div>
              <div className="card" style={{ flex: "1", padding: "20px", borderLeft: "4px solid #ef4444" }}>
                <span style={{ fontSize: "10px", color: "#6b7280", display: "block", fontWeight: "bold" }}>AKADEMIK CHETLASHTIRISH</span>
                <h2 style={{ margin: "5px 0 0 0", color: "#ef4444", fontSize: "24px", fontWeight: "900" }}>{kickedCount} ta</h2>
                <p style={{ margin: "3px 0 0 0", fontSize: "10px", color: "#ef4444", fontWeight: "bold" }}>Tizimdan haydaldi</p>
              </div>
            </div>

            <div className="card" style={{ padding: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "15px" }}>
                <div>
                  <h3 style={{ margin: 0, color: "inherit" }}>2-Chorak Analitikasi & Natijalari</h3>
                  <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#6b7280" }}>O'quv markazining umumiy o'zlashtirish jadvali</p>
                </div>
                <span style={{ background: "rgba(0, 210, 255, 0.1)", color: "#00d2ff", padding: "5px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" }}>
                  Jami ro'yxat: {statsStudents.length} talaba
                </span>
              </div>

              <div style={{ maxHeight: "420px", overflowY: "auto", paddingRight: "5px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "10px", color: "#6b7280", fontSize: "11px" }}>ID</th>
                      <th style={{ padding: "10px", color: "#6b7280", fontSize: "11px" }}>TALABA F.I.SH</th>
                      <th style={{ padding: "10px", color: "#6b7280", fontSize: "11px" }}>2-CHORAK BAHOSI</th>
                      <th style={{ padding: "10px", color: "#6b7280", fontSize: "11px" }}>KO'RSATKICH (%)</th>
                      <th style={{ padding: "10px", color: "#6b7280", fontSize: "11px" }}>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {statsStudents.map((st) => {
                      let statusText = "O'qimoqda";
                      let color = "#10b981";
                      let rowBg = "transparent";

                      if (st.foiz < 30) {
                        statusText = `Haydaldi (${st.foiz}%)`;
                        color = "#ef4444";
                        rowBg = "rgba(239, 68, 68, 0.01)";
                      } else if (st.foiz === 150) {
                        statusText = "Eng yuqori (150%)";
                        color = "#10b981";
                      } else if (st.foiz === 30) {
                        statusText = "Kritik chegara (30%)";
                        color = "#f59e0b";
                      } else {
                        statusText = `Faol (${st.foiz}%)`;
                      }

                      return (
                        <tr key={st.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.02)", background: rowBg }}>
                          <td style={{ padding: "12px 10px", color: "#6b7280" }}>#{2000 + st.id}</td>
                          <td style={{ padding: "12px 10px", fontWeight: "bold", color: "inherit" }}>{st.fullname}</td>
                          <td style={{ padding: "12px 10px" }}>
                            <span style={{ background: st.foiz < 30 ? "rgba(239, 68, 68, 0.1)" : "rgba(255,255,255,0.03)", padding: "3px 10px", borderRadius: "6px", color: st.foiz < 30 ? "#ef4444" : "inherit", fontWeight: "600" }}>
                              {st.chorakBaho} baho
                            </span>
                          </td>
                          <td style={{ padding: "12px 10px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <div style={{ width: "60px", background: "rgba(255,255,255,0.05)", height: "4px", borderRadius: "2px", overflow: "hidden" }}>
                                <div style={{ width: `${Math.min(st.foiz, 100)}%`, background: color, height: "100%" }}></div>
                              </div>
                              <span style={{ color: color, fontWeight: "bold" }}>{st.foiz}%</span>
                            </div>
                          </td>
                          <td style={{ padding: "12px 10px", color: color, fontWeight: "bold", fontSize: "11px" }}>
                            {statusText}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- D. SETTINGS BOSILGANDA --- */}
        {activeTab === "Settings" && (
          <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
            <div className="card" style={{ padding: "25px", display: "flex", alignItems: "center", gap: "20px", marginBottom: "25px", background: theme === "dark" ? "rgba(255,255,255,0.02)" : "#fff" }}>
              <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "linear-gradient(135deg, #00d2ff, #0066ff)", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "28px", color: "#fff", fontWeight: "900" }}>
               <img src={img} alt="" style={{ width: "70px", height: "70px", borderRadius: "50%",}}/>
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: "18px" }}>JONIBEK DEV</h2>
                <p style={{ margin: "4px 0 0 0", color: "#00d2ff", fontSize: "13px", fontWeight: "bold" }}>Senior React Instructor</p>
                <span style={{ display: "inline-block", marginTop: "6px", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", padding: "3px 10px", borderRadius: "12px", fontSize: "11px", fontWeight: "600" }}>
                  💼 Tajriba: 4 yildan beri faoliyat yuritadi
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px", marginBottom: "25px", flexWrap: "wrap" }}>
              <div className="card" style={{ flex: "1", minWidth: "280px", padding: "20px" }}>
                <h3 style={{ margin: "0 0 15px 0", fontSize: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
                  {theme === "dark" ? <FaMoon color="#00d2ff"/> : <FaSun color="#f59e0b"/>} O'RQA FON REJIMINI ALMASHTIRISH
                </h3>
                <p style={{ color: "#6b7280", fontSize: "12px", marginBottom: "15px" }}>Tizim fon rangini qora va oq ko'rinishga moslang.</p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => setTheme("dark")} style={{ flex: "1", padding: "10px", background: theme === "dark" ? "#00d2ff" : "rgba(0,0,0,0.05)", color: theme === "dark" ? "#000" : "inherit", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>QORA FON</button>
                  <button onClick={() => setTheme("light")} style={{ flex: "1", padding: "10px", background: theme === "light" ? "#0066ff" : "rgba(0,0,0,0.05)", color: theme === "light" ? "#fff" : "inherit", border: "1px solid rgba(0,0,0,0.1)", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>OQ FON</button>
                </div>
              </div>

              <div className="card" style={{ flex: "1", minWidth: "280px", padding: "20px" }}>
                <h3 style={{ margin: "0 0 15px 0", fontSize: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaTextHeight color="#8b5cf6" /> SHRIFTLAR HAJMINI SOZLASH
                </h3>
                <p style={{ color: "#6b7280", fontSize: "12px", marginBottom: "15px" }}>Butun interfeys matn o'lchamini kattalashtiring yoki kichiklashtiring.</p>
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <button onClick={() => setFontSize(Math.max(12, fontSize - 1))} style={{ width: "40px", height: "40px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "18px", color: "inherit", cursor: "pointer", fontWeight: "bold" }}>-</button>
                  <span style={{ fontSize: "16px", fontWeight: "bold", minWidth: "60px", textAlign: "center" }}>{fontSize}px</span>
                  <button onClick={() => setFontSize(Math.min(20, fontSize + 1))} style={{ width: "40px", height: "40px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "18px", color: "inherit", cursor: "pointer", fontWeight: "bold" }}>+</button>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <div className="card" style={{ flex: "1", minWidth: "300px", padding: "20px" }}>
                <h3 style={{ margin: "0 0 15px 0", fontSize: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaUserPlus color="#10b981" /> TIZIMGA YANGI O'QUVCHI QO'SHISH
                </h3>
                <form onSubmit={handleAddStudent} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <input type="text" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} placeholder="Talaba F.I.SH kiriting..." style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit" }} required />
                  <select value={newStudentCourse} onChange={(e) => setNewStudentCourse(e.target.value)} style={{ width: "100%", background: theme === "dark" ? "#0a0f1d" : "#fff", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit" }}>
                    <option value="React">React Node</option>
                    <option value="Frontend">Frontend BootCamp</option>
                    <option value="JavaScript">JavaScript Core</option>
                  </select>
                  <button type="submit" style={{ width: "100%", padding: "10px", background: "#10b981", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>GURUHGA QO'SHISH</button>
                </form>
              </div>

              <div className="card" style={{ flex: "1", minWidth: "300px", padding: "20px" }}>
                <h3 style={{ margin: "0 0 15px 0", fontSize: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaPaperPlane color="#ef4444" /> DIREKTORGA ARIZA YOKI ZAYAVKA YUBORISH
                </h3>
                <form onSubmit={handleSendRequest} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <textarea rows="3" value={directorMessage} onChange={(e) => setDirectorMessage(e.target.value)} placeholder="Direktorga arizangiz matnini yoki taklifingizni yozing..." style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px", borderRadius: "8px", color: "inherit", resize: "none" }} required></textarea>
                  <button type="submit" style={{ width: "100%", padding: "10px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>ARIZANI YUBORISH</button>
                </form>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;