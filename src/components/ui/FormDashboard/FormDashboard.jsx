import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";

function FormDashboard() {
  // 1. جلب دالة التحديث من الـ Router context اللي عملناها في الأب
  const [setIsDraft] = useOutletContext();

  // 2. عمل State لتخزين قيم الـ Inputs
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // 3. دالة مراقبة التغييرات أثناء الكتابة
  const handleChange = (e) => {
    const { id, value } = e.target;

    // تحديث قيمة المدخل اللي بنكتب فيه حالياً
    const updatedData = { ...formData, [id]: value };
    setFormData(updatedData);

    // 4. التشيك: هل أي حقل فيه كلام؟ (حتى لو مسافات بنشيلها بـ trim)
    const hasContent = Object.values(updatedData).some(
      (val) => val.trim() !== ""
    );

    // تحديث الـ Badge (لو true هيظهر، لو الحقول فضيت وبقت false هيختفي)
    setIsDraft(hasContent);
  };

  return (
    <div className="container">
      <form onSubmit={(e) => e.preventDefault()}>
        
        {/* حقل الإيميل */}
        <div className="form-group mb-3">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email" // الـ id هنا لازم يطابق اسم الحقل في الـ state
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
          <small className="form-text text-muted">
            We'll never share your email with anyone else.
          </small>
        </div>

        {/* حقل الباسورد */}
        <div className="form-group mb-3">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="form-control"
            id="password" // الـ id هنا لازم يطابق اسم الحقل في الـ state
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormDashboard;