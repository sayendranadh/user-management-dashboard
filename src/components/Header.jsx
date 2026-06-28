import { RefreshCw, UserPlus, UsersRound } from 'lucide-react';

function Header({ totalUsers, onAddUser, onRefresh, isLoading }) {
  return (
    <header className="app-header">
      <div className="brand-block">
        <span className="brand-mark"><UsersRound size={24} /></span>
        <div>
          <p className="eyebrow">JSONPlaceholder Admin</p>
          <h1>User Management Dashboard</h1>
        </div>
      </div>

      <div className="header-actions">
        <span className="record-count">{totalUsers} records</span>
        <button className="secondary-button" type="button" onClick={onRefresh} disabled={isLoading}>
          <RefreshCw size={18} className={isLoading ? 'spin' : ''} />
          Refresh
        </button>
        <button className="primary-button" type="button" onClick={onAddUser}>
          <UserPlus size={18} />
          Add User
        </button>
      </div>
    </header>
  );
}

export default Header;
