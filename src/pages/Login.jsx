import LoginTemplate from '../templates/LoginTemplate';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || '/contacts';

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await login(form.email, form.password);
      nav(from, { replace: true });
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <LoginTemplate form={form} setForm={setForm} err={err} submit={submit} />
  );
}
