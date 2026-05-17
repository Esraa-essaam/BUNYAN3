import { Outlet } from "react-router-dom";

// 1. استقبل الدالة هنا كـ Prop من ملف الـ Dashboard الرئيسي
function Users ({ setIsDraft }){
    return (
        <section className="py-4">
            {/* 2. مرر الدالة جوه الـ context عشان الـ FormDashboard يقدر يسحبها ويستخدمها */}
            <Outlet context={[setIsDraft]}/>
        </section>
    )
}

export default Users;