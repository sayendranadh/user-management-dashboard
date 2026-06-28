import { Pencil, Trash2 } from 'lucide-react';

function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td>
        <a href={`mailto:${user.email}`}>{user.email}</a>
      </td>
      <td>
        <span className="department-pill">{user.department}</span>
      </td>
      <td>
        <div className="row-actions">
          <button className="compact-button" type="button" onClick={() => onEdit(user)}>
            <Pencil size={16} />
            Edit
          </button>
          <button className="danger-button" type="button" onClick={() => onDelete(user)}>
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default UserRow;
