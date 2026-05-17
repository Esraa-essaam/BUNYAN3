import { NavLink } from 'react-router-dom';
import Styles from './Sidebar.module.css';

// 1. استقبلنا الـ isDraft هنا كـ Prop
function Sidebar({ isDraft }) {

  const links = [
    { icon: "fa-chart-line", title: "Status", path: "/" },
    { icon: "fa-users", title: "User management", path: "/users" },
    { icon: "fa-building", title: "Project management", path: "/projects" },
    { icon: "fa-building", title: "Developer management", path: "/Developer" },
    { icon: "fa-globe", title: "CMS", path: "/CMS" },
    { icon: "fa-message", title: "Live Chat", path: "/Live" },
  ];

  return (
    <aside className={`${Styles.Sidebar} min-vh-100 py-4`}>
      <div className='fw-semibold px-3 fs-4 mb-2'>
        Dashboard
      </div>
      <nav>
        {links.map((item, index) => (
          <div key={index}>
            <NavLink 
              to={item.path}
              className={`${Styles.navItem} d-flex align-items-center justify-content-between gap-3`} 
              // ملحوظة: ضفنا justify-content-between علشان الـ Badge يروح على اليمين وشكله يبقى متناسق
            >
              <div className="d-flex align-items-center gap-3">
                <i className={`fa-solid ${item.icon}`}></i>
                <span className='fs-6'>{item.title}</span>
              </div>

              {/* 2. الشرط: لو اللينك الحالي هو إدارة المستخدمين والـ isDraft بـ true، اعرض الـ Badge */}
              {item.path === "/users" && isDraft && (
                <span className="badge bg-danger text-white px-2 py-1 fs-7">Draft</span>
              )}

            </NavLink>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;