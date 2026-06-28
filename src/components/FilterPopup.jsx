import { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { EMPTY_FILTERS } from '../utils/constants.js';

function FilterPopup({ filters, departments, onApply, onClear, onClose }) {
  const [draftFilters, setDraftFilters] = useState(filters);

  useEffect(() => {
    setDraftFilters(filters);
  }, [filters]);

  function updateDraft(field, value) {
    setDraftFilters((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onApply(draftFilters);
  }

  function handleReset() {
    setDraftFilters(EMPTY_FILTERS);
    onClear();
  }

  return (
    <div className="filter-popover" role="dialog" aria-modal="false" aria-label="Filter users">
      <div className="popover-title">
        <strong>Filter Users</strong>
        <button className="icon-button" type="button" aria-label="Close filters" onClick={onClose}>
          <X size={17} />
        </button>
      </div>

      <form className="filter-form" onSubmit={handleSubmit}>
        <label>
          First Name
          <input value={draftFilters.firstName} onChange={(event) => updateDraft('firstName', event.target.value)} />
        </label>
        <label>
          Last Name
          <input value={draftFilters.lastName} onChange={(event) => updateDraft('lastName', event.target.value)} />
        </label>
        <label>
          Email
          <input value={draftFilters.email} onChange={(event) => updateDraft('email', event.target.value)} />
        </label>
        <label>
          Department
          <select value={draftFilters.department} onChange={(event) => updateDraft('department', event.target.value)}>
            <option value="">Any department</option>
            {departments.map((department) => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={handleReset}>
            <RotateCcw size={17} />
            Reset
          </button>
          <button className="primary-button" type="submit">
            <Check size={17} />
            Apply
          </button>
        </div>
      </form>
    </div>
  );
}

export default FilterPopup;
