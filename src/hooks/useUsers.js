import { useCallback, useEffect, useState } from 'react';
import { createUser, deleteUser, getUsers, updateUser } from '../api/userService.js';
import { makeApiPayload, mapApiUser, normalizeUserForm } from '../utils/helpers.js';

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await getUsers();
      setUsers(response.data.map(mapApiUser));
    } catch {
      setError('Unable to fetch active users from the database. Please verify your connection status and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  async function addUser(formData) {
    setIsMutating(true);
    setError('');

    try {
      const response = await createUser(makeApiPayload(formData));

      setUsers((currentUsers) => {
        const highestId = currentUsers.reduce((maxId, user) => Math.max(maxId, Number(user.id) || 0), 0);
        const apiId = Number(response.data?.id);
        const nextId = Number.isFinite(apiId) && !currentUsers.some((user) => Number(user.id) === apiId)
          ? apiId
          : highestId + 1;

        return [normalizeUserForm(formData, nextId), ...currentUsers];
      });

      return true;
    } catch {
      setError('Could not create the user. Please try again.');
      return false;
    } finally {
      setIsMutating(false);
    }
  }

  async function editUser(id, formData) {
    setIsMutating(true);
    setError('');

    try {
      await updateUser(id, makeApiPayload(formData));
      setUsers((currentUsers) => currentUsers.map((user) => (
        Number(user.id) === Number(id) ? normalizeUserForm(formData, id) : user
      )));

      return true;
    } catch {
      setError('Could not update the selected user. Please try again.');
      return false;
    } finally {
      setIsMutating(false);
    }
  }

  async function removeUser(id) {
    setIsMutating(true);
    setError('');

    try {
      await deleteUser(id);
      setUsers((currentUsers) => currentUsers.filter((user) => Number(user.id) !== Number(id)));
      return true;
    } catch {
      setError('Could not complete the delete operation.');
      return false;
    } finally {
      setIsMutating(false);
    }
  }

  return {
    users,
    isLoading,
    isMutating,
    error,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
    clearError: () => setError('')
  };
}
