import { useState } from 'react';
import RegisterTemplate from '../templates/RegisterTemplate';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', name: '', phone: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await api.register(form);
      nav('/login');
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <RegisterTemplate form={form} setForm={setForm} err={err} submit={submit} />
  );
}
