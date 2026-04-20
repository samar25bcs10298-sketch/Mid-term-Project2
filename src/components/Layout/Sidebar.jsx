import { NavLink, useNavigate } from 'react-router-dom';
import {
  MdDashboard, MdReceiptLong, MdAddCircle,
  MdAccountBalance, MdBarChart, MdAttachMoney
} from 'react-icons/md';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard', icon: <MdDashboard size={20} />, label: 'Dashboard' },
  { to: '/transactions', icon: <MdReceiptLong size={20} />, label: 'Transactions' },
  { to: '/budget', icon: <MdAccountBalance size={20} />, label: 'Budget' },
  { to: '/analytics', icon: <MdBarChart size={20} />, label: 'Analytics' },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo" onClick={() => navigate('/dashboard')}>
          <div className="sidebar-logo-icon"><MdAttachMoney size={22} /></div>
          <span className="sidebar-logo-text">FinTrack</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="btn btn-primary w-full" onClick={() => navigate('/transactions/new')}>
            <MdAddCircle size={18} />
            Add Transaction
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
