import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Filter, X } from 'lucide-react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterPopup from './components/FilterPopup.jsx';
import UserTable from './components/UserTable.jsx';
import Pagination from './components/Pagination.jsx';
import UserForm from './components/UserForm.jsx';
import ConfirmDelete from './components/ConfirmDelete.jsx';
import { useUsers } from './hooks/useUsers.js';
import { DEFAULT_SORT_CONFIG, DEPARTMENTS, EMPTY_FILTERS, PAGE_SIZE_OPTIONS } from './utils/constants.js';
import { applySearchAndFilters, countActiveFilters, paginateUsers, sortUsers } from './utils/helpers.js';

function App() {
  const {
    users,
    isLoading,
    isMutating,
    error,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
    clearError
  } = useUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT_CONFIG);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [formMode, setFormMode] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [toast, setToast] = useState('');

  const departments = useMemo(() => (
    Array.from(new Set([...DEPARTMENTS, ...users.map((user) => user.department)])).filter(Boolean)
  ), [users]);

  const filteredUsers = useMemo(
    () => applySearchAndFilters(users, searchQuery, filters),
    [users, searchQuery, filters]
  );

  const sortedUsers = useMemo(
    () => sortUsers(filteredUsers, sortConfig),
    [filteredUsers, sortConfig]
  );

  const pagination = useMemo(
    () => paginateUsers(sortedUsers, currentPage, pageSize),
    [sortedUsers, currentPage, pageSize]
  );

  const activeFilterCount = countActiveFilters(filters);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, sortConfig, pageSize]);

  function handleSort(field) {
    setSortConfig((current) => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  }

  function openAddForm() {
    setSelectedUser(null);
    setFormMode('add');
  }

  function openEditForm(user) {
    setSelectedUser(user);
    setFormMode('edit');
  }

  async function handleUserSubmit(formData) {
    const succeeded = formMode === 'edit' && selectedUser
      ? await editUser(selectedUser.id, formData)
      : await addUser(formData);

    if (succeeded) {
      setToast(formMode === 'edit' ? 'User record updated.' : 'User record created.');
      setFormMode(null);
      setSelectedUser(null);
    }
  }

  async function handleDeleteConfirm(id) {
    const succeeded = await removeUser(id);

    if (succeeded) {
      setToast('User record deleted.');
      setDeleteCandidate(null);
    }
  }

  return (
    <div className="app-shell">
      <Header
        totalUsers={users.length}
        onAddUser={openAddForm}
        onRefresh={fetchUsers}
        isLoading={isLoading}
      />

      <main className="dashboard-main">
        <section className="summary-grid" aria-label="User summary">
          <SummaryCard label="Total Users" value={users.length} />
          <SummaryCard label="Visible Matches" value={sortedUsers.length} />
          <SummaryCard label="Departments" value={departments.length} />
        </section>

        <section className="toolbar-panel">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="filter-wrap">
            <button
              className={activeFilterCount ? 'filter-button active' : 'filter-button'}
              type="button"
              onClick={() => setIsFilterOpen((current) => !current)}
            >
              <Filter size={18} />
              Filters
              {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
            </button>

            {isFilterOpen && (
              <FilterPopup
                filters={filters}
                departments={departments}
                onApply={(nextFilters) => {
                  setFilters(nextFilters);
                  setIsFilterOpen(false);
                }}
                onClear={() => {
                  setFilters(EMPTY_FILTERS);
                  setIsFilterOpen(false);
                }}
                onClose={() => setIsFilterOpen(false)}
              />
            )}
          </div>
        </section>

        {error && (
          <div className="system-alert" role="alert">
            <AlertTriangle size={20} />
            <span>{error}</span>
            <button className="icon-button" type="button" aria-label="Dismiss error" onClick={clearError}>
              <X size={17} />
            </button>
          </div>
        )}

        {toast && (
          <div className="success-alert" role="status">
            <span>{toast}</span>
            <button className="icon-button" type="button" aria-label="Dismiss message" onClick={() => setToast('')}>
              <X size={17} />
            </button>
          </div>
        )}

        <UserTable
          users={pagination.visibleUsers}
          sortConfig={sortConfig}
          onSort={handleSort}
          onEdit={openEditForm}
          onDelete={setDeleteCandidate}
          isLoading={isLoading}
        />

        <Pagination
          currentPage={pagination.safePage}
          totalPages={pagination.totalPages}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          totalItems={sortedUsers.length}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </main>

      {formMode && (
        <UserForm
          mode={formMode}
          user={selectedUser}
          departments={departments}
          isSubmitting={isMutating}
          onClose={() => {
            setFormMode(null);
            setSelectedUser(null);
          }}
          onSubmit={handleUserSubmit}
        />
      )}

      <ConfirmDelete
        user={deleteCandidate}
        isSubmitting={isMutating}
        onCancel={() => setDeleteCandidate(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <article className="summary-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

export default App;
