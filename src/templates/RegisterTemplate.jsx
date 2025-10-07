import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';

export default function RegisterTemplate({ form, setForm, err, submit }) {
  return (
    <Box sx={{ maxWidth: 520, margin: '40px auto' }}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="h1" gutterBottom>Créer un compte</Typography>
          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              autoFocus
            />
            <TextField
              label="Mot de passe"
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
            <TextField
              label="Nom (optionnel)"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <TextField
              label="Téléphone (optionnel)"
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            />
            {err && <Typography color="error">{err}</Typography>}
            <Button type="submit" variant="contained" color="primary">S’inscrire</Button>
          </Box>
          <Typography sx={{ mt: 2 }}>
            Déjà inscrit ? <Link to="/login">Connexion</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
