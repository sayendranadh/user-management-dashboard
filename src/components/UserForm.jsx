import { useEffect, useState } from 'react';
import { AlertCircle, Save, UserPlus, X } from 'lucide-react';
import { EMPTY_USER_FORM } from '../utils/constants.js';
import { validateUserForm } from '../utils/validators.js';

function UserForm({ mode, user, departments, isSubmitting, onClose, onSubmit }) {
  const [formData, setFormData] = useState(EMPTY_USER_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(user || EMPTY_USER_FORM);
    setErrors({});
  }, [user, mode]);

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateUserForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await onSubmit(formData);
  }

  const title = mode === 'edit' ? 'Edit User' : 'Add User';

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">{mode === 'edit' ? `Record #${user?.id}` : 'New record'}</p>
            <h2 id="user-form-title">{title}</h2>
          </div>
          <button className="icon-button" type="button" aria-label="Close form" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form className="user-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FieldError label="First Name" error={errors.firstName}>
              <input
                value={formData.firstName}
                aria-invalid={Boolean(errors.firstName)}
                onChange={(event) => updateField('firstName', event.target.value)}
              />
            </FieldError>
            <FieldError label="Last Name" error={errors.lastName}>
              <input
                value={formData.lastName}
                aria-invalid={Boolean(errors.lastName)}
                onChange={(event) => updateField('lastName', event.target.value)}
              />
            </FieldError>
            <FieldError label="Email" error={errors.email}>
              <input
                type="email"
                value={formData.email}
                aria-invalid={Boolean(errors.email)}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </FieldError>
            <FieldError label="Department" error={errors.department}>
              <select
                value={formData.department}
                aria-invalid={Boolean(errors.department)}
                onChange={(event) => updateField('department', event.target.value)}
              >
                {departments.map((department) => (
                  <option key={department} value={department}>{department}</option>
                ))}
              </select>
            </FieldError>
          </div>

          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {mode === 'edit' ? <Save size={18} /> : <UserPlus size={18} />}
              {mode === 'edit' ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function FieldError({ label, error, children }) {
  return (
    <label className={error ? 'field has-error' : 'field'}>
      <span>{label}</span>
      {children}
      {error && (
        <small className="field-error">
          <AlertCircle size={14} />
          {error}
        </small>
      )}
    </label>
  );
}

export default UserForm;
