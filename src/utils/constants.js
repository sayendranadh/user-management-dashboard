export const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const DEPARTMENTS = [
  'Engineering',
  'IT',
  'Sales',
  'Operations',
  'Finance',
  'Support'
];

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export const EMPTY_FILTERS = {
  firstName: '',
  lastName: '',
  email: '',
  department: ''
};

export const EMPTY_USER_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  department: 'Engineering'
};

export const DEFAULT_SORT_CONFIG = {
  field: 'firstName',
  direction: 'asc'
};
