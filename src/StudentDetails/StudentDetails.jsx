import React from 'react';

const StudentDetails = ({ student, setView }) => {
  // Agar student tanlanmagan bo'lsa, komponent ko'rinmaydi
  if (!student) return null;

  return (
    <div className="student-profile">
      {/* Sxemadagi "studentlar sahifasi"ga qaytish yo'li */}
      <button className="back-btn" onClick={() => setView("list")}>
        ← Ro'yxatga qaytish
      </button>

      <div className="profile-header">
        <h1>{student.name}</h1>
        <span className={`badge ${student.status}`}>
          {student.status === 'paid' ? "To'langan" : "Qarzdor"}
        </span>
      </div>

      <div className="info-card">
        <h3>Barcha ma'lumotlar:</h3>
        <hr />
        <div className="info-grid">
          <p><strong>ID:</strong> #{student.id}</p>
          <p><strong>Guruh:</strong> {student.group}</p>
          
          {/* Sxemadagi "telefon raqam 2" va "manzil" kabi maydonlarni dinamik chiqarish */}
          <p><strong>Asosiy tel:</strong> +998 90 123 45 67</p>
          <p><strong>Qo'shimcha tel:</strong> {student.phone2 || "Kiritilmagan"}</p>
          <p><strong>Manzil:</strong> {student.address || "Toshkent shahar"}</p>
          <p><strong>Kurs turi:</strong> {student.course || "Frontend React"}</p>
          
          {/* Sxema bo'yicha qo'shimcha mantiq */}
          <p><strong>Ro'yxatdan o'tgan sana:</strong> 2026-05-12</p>
        </div>
      </div>

      <style jsx>{`
        .student-profile { padding: 20px; }
        .profile-header { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; }
        .info-grid { 
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          gap: 15px; 
          margin-top: 15px; 
        }
        .info-card h3 { color: #2c3e50; }
        hr { border: 0; border-top: 1px solid #eee; margin: 10px 0; }
      `}</style>
    </div>
  );
};

export default StudentDetails;