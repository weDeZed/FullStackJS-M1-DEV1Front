import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ContactsTemplate({ contacts, form, setForm, err, loading, add, upd, delC, logout, editId, editForm, setEditForm, startEdit, cancelEdit, submitEdit }) {
  if (loading) return <Typography sx={{ mt: 4, textAlign: 'center' }}>Chargement…</Typography>;
  return (
    <Box sx={{ maxWidth: 760, margin: '40px auto' }}>
      <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'center', mb: 2 }}>
        <Typography variant="h4">Mes contacts</Typography>
        <Button variant="outlined" color="secondary" onClick={logout}>Se déconnecter</Button>
      </Box>
      {err && <Typography color="error" sx={{ mb: 2 }}>{err}</Typography>}
      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Box component="form" onSubmit={add} sx={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr auto', gap:2 }}>
            <TextField
              placeholder="Prénom"
              value={form.firstName}
              onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
              size="small"
              required
            />
            <TextField
              placeholder="Nom"
              value={form.lastName}
              onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
              size="small"
              required
            />
            <TextField
              placeholder="Téléphone"
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              size="small"
              required
            />
            <Button type="submit" variant="contained">Ajouter</Button>
          </Box>
        </CardContent>
      </Card>
      <List sx={{ width: '100%' }}>
        {contacts.map(c => (
          <Card key={c._id} variant="outlined" sx={{ mb: 2 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {editId === c._id ? (
                <Box component="form" onSubmit={submitEdit} sx={{ display:'flex', gap:1, flex:1 }}>
                  <TextField
                    placeholder="Prénom"
                    value={editForm.firstName}
                    onChange={e => setEditForm(f => ({ ...f, firstName: e.target.value }))}
                    size="small"
                    required
                  />
                  <TextField
                    placeholder="Nom"
                    value={editForm.lastName}
                    onChange={e => setEditForm(f => ({ ...f, lastName: e.target.value }))}
                    size="small"
                    required
                  />
                  <TextField
                    placeholder="Téléphone"
                    value={editForm.phone}
                    onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))}
                    size="small"
                    required
                  />
                  <Button type="submit" variant="contained" color="primary">Valider</Button>
                  <Button variant="outlined" color="secondary" onClick={cancelEdit}>Annuler</Button>
                </Box>
              ) : (
                <>
                  <ListItem disablePadding sx={{ flex: 1 }}>
                    <ListItemText
                      primary={<strong>{c.firstName} {c.lastName}</strong>}
                      secondary={c.phone}
                    />
                  </ListItem>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton color="primary" onClick={() => startEdit(c)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => delC(c._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </List>
    </Box>
  );
}
