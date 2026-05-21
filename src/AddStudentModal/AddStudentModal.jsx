import React, { useState } from 'react';

const AddStudentModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState({ name: '', phone2: '', address: '', course: '' });

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Yangi o'quvchi qo'shish</h2>
        <input type="text" placeholder="Ism Familiya" onChange={(e) => setForm({...form, name: e.target.value})} />
        <input type="text" placeholder="Telefon raqam 2" onChange={(e) => setForm({...form, phone2: e.target.value})} />
        <input type="text" placeholder="Manzil" onChange={(e) => setForm({...form, address: e.target.value})} />
        <input type="text" placeholder="Kurs" onChange={(e) => setForm({...form, course: e.target.value})} />
        <div className="modal-actions">
          <button onClick={() => onAdd(form)}>Qo'shish</button>
          <button onClick={onClose}>Yopish</button>
        </div>
      </div>
    </div>
  );
};

export default AddStudentModal;