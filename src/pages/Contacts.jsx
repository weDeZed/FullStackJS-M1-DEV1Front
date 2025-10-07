import ContactsTemplate from '../templates/ContactsTemplate';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { api } from '../lib/api';


export default function Contacts() {
  const { logout } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ firstName:'', lastName:'', phone:'' });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ firstName:'', lastName:'', phone:'' });

  const load = async () => {
    try {
      setLoading(true);
      const data = await api.getContacts();
      setContacts(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const newC = await api.createContact(form);
      setContacts((prev) => [newC, ...prev]);
      setForm({ firstName:'', lastName:'', phone:'' });
    } catch (e) {
      setErr(e.message);
    }
  };

  const startEdit = (contact) => {
    setEditId(contact._id);
    setEditForm({
      firstName: contact.firstName || '',
      lastName: contact.lastName || '',
      phone: contact.phone || ''
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditForm({ firstName:'', lastName:'', phone:'' });
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const updated = await api.updateContact(editId, editForm);
      setContacts(cs => cs.map(c => c._id === editId ? updated : c));
      cancelEdit();
    } catch (e) {
      setErr(e.message);
    }
  };

  const upd = async (id, patch) => {
    // conservé pour compatibilité template, mais non utilisé
  };

  const delC = async (id) => {
    try {
      await api.deleteContact(id);
      setContacts(cs => cs.filter(c => c._id !== id));
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <ContactsTemplate
      contacts={contacts}
      form={form}
      setForm={setForm}
      err={err}
      loading={loading}
      add={add}
      upd={upd}
      delC={delC}
      logout={logout}
      editId={editId}
      editForm={editForm}
      setEditForm={setEditForm}
      startEdit={startEdit}
      cancelEdit={cancelEdit}
      submitEdit={submitEdit}
    />
  );
}
