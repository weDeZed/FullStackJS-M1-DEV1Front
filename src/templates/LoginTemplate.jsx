import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';

export default function LoginTemplate({ form, setForm, err, submit }) {
  return (
    <Box sx={{ maxWidth: 420, margin: '40px auto' }}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="h1" gutterBottom>Connexion</Typography>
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
            {err && <Typography color="error">{err}</Typography>}
            <Button type="submit" variant="contained" color="primary">Se connecter</Button>
          </Box>
          <Typography sx={{ mt: 2 }}>
            Pas de compte ? <Link to="/register">Créer un compte</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
