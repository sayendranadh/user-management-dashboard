import { AlertTriangle, Trash2, X } from 'lucide-react';

function ConfirmDelete({ user, isSubmitting, onCancel, onConfirm }) {
  if (!user) return null;

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-panel confirm-panel" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <div className="modal-header">
          <div className="warning-mark">
            <AlertTriangle size={22} />
          </div>
          <button className="icon-button" type="button" aria-label="Close delete confirmation" onClick={onCancel}>
            <X size={18} />
          </button>
        </div>

        <h2 id="delete-title">Delete User</h2>
        <p>
          Are you sure you want to delete {user.firstName} {user.lastName}? This action removes the record from the current dashboard state.
        </p>

        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={onCancel}>Cancel</button>
          <button className="danger-button strong" type="button" disabled={isSubmitting} onClick={() => onConfirm(user.id)}>
            <Trash2 size={18} />
            Delete User
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDelete;
