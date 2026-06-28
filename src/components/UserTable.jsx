import { ArrowDownAZ, ArrowUpZA } from 'lucide-react';
import UserRow from './UserRow.jsx';

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' }
];

function UserTable({ users, sortConfig, onSort, onEdit, onDelete, isLoading }) {
  return (
    <section className="table-panel" aria-label="User records">
      <div className="table-scroll">
        <table className="user-table">
          <thead>
            <tr>
              {columns.map((column) => {
                const isActive = sortConfig.field === column.key;

                return (
                  <th key={column.key} scope="col" aria-sort={isActive ? sortConfig.direction : 'none'}>
                    <button type="button" onClick={() => onSort(column.key)}>
                      {column.label}
                      {isActive && (
                        sortConfig.direction === 'asc' ? <ArrowDownAZ size={16} /> : <ArrowUpZA size={16} />
                      )}
                    </button>
                  </th>
                );
              })}
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && Array.from({ length: 6 }).map((_, index) => (
              <tr className="skeleton-row" key={`skeleton-${index}`}>
                <td colSpan="6"><span /></td>
              </tr>
            ))}

            {!isLoading && users.map((user) => (
              <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
            ))}

            {!isLoading && users.length === 0 && (
              <tr>
                <td className="empty-table" colSpan="6">No users match the active criteria.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default UserTable;
