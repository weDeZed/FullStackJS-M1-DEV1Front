import UsersTemplate from '../templates/UsersTemplate';
import { useState, useEffect } from 'react';
import { api } from '../lib/api';
export default function Users() {
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.getUsers().then(setUsers).catch(e => setErr(e.message));
  }, []);

  return (
    <UsersTemplate users={users} err={err} />
  );
}
