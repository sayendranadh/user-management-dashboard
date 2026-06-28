import { DEPARTMENTS } from './constants.js';

const sortFieldGroups = {
  id: ['id'],
  firstName: ['firstName', 'lastName', 'email', 'department'],
  lastName: ['lastName', 'firstName', 'email', 'department'],
  name: ['firstName', 'lastName', 'email', 'department'],
  email: ['email', 'lastName', 'firstName', 'department'],
  department: ['department', 'lastName', 'firstName', 'email']
};

export function splitFullName(fullName = '') {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean);

  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' ') || ''
  };
}

export function mapApiUser(user, index) {
  const { firstName, lastName } = splitFullName(user.name);
  const department = DEPARTMENTS[index % DEPARTMENTS.length];

  return {
    id: Number(user.id),
    firstName,
    lastName,
    email: user.email || '',
    department,
    username: user.username || '',
    city: user.address?.city || '',
    companyName: user.company?.name || ''
  };
}

export function makeApiPayload(user) {
  return {
    name: `${user.firstName.trim()} ${user.lastName.trim()}`.trim(),
    username: `${user.firstName}.${user.lastName}`.replace(/\s+/g, '').toLowerCase(),
    email: user.email.trim(),
    company: {
      name: user.department.trim()
    }
  };
}

export function normalizeUserForm(formData, id) {
  return {
    id,
    firstName: formData.firstName.trim(),
    lastName: formData.lastName.trim(),
    email: formData.email.trim(),
    department: formData.department.trim()
  };
}

export function applySearchAndFilters(users, searchQuery, filters) {
  const query = searchQuery.trim().toLowerCase();
  const activeFilters = Object.entries(filters).filter(([, value]) => value.trim());

  return users.filter((user) => {
    const searchMatches = !query || [user.firstName, user.lastName, user.email]
      .some((value) => value.toLowerCase().includes(query));

    const filtersMatch = activeFilters.every(([field, value]) => {
      const target = String(user[field] || '').toLowerCase();
      return target.includes(value.trim().toLowerCase());
    });

    return searchMatches && filtersMatch;
  });
}

export function sortUsers(users, sortConfig) {
  const fields = sortFieldGroups[sortConfig.field] || [sortConfig.field];
  const multiplier = sortConfig.direction === 'asc' ? 1 : -1;

  return [...users].sort((left, right) => {
    for (const field of fields) {
      if (field === 'id') {
        const idDifference = Number(left.id) - Number(right.id);
        if (idDifference !== 0) return idDifference * multiplier;
        continue;
      }

      const leftValue = String(left[field] || '').toLowerCase();
      const rightValue = String(right[field] || '').toLowerCase();
      const comparison = leftValue.localeCompare(rightValue, undefined, { numeric: true });

      if (comparison !== 0) {
        return comparison * multiplier;
      }
    }

    return 0;
  });
}

export function paginateUsers(users, currentPage, pageSize) {
  const totalPages = Math.max(1, Math.ceil(users.length / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visibleUsers = users.slice(startIndex, startIndex + pageSize);

  return {
    visibleUsers,
    totalPages,
    safePage,
    startIndex,
    endIndex: startIndex + visibleUsers.length
  };
}

export function countActiveFilters(filters) {
  return Object.values(filters).filter((value) => value.trim()).length;
}
