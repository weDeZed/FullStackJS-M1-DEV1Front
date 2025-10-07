import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';

export default function UsersTemplate({ users, err }) {
  return (
    <Box sx={{ maxWidth: 720, margin: '40px auto' }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Utilisateurs</Typography>
      {err && <Typography color="error" sx={{ mb: 2 }}>{err}</Typography>}
      <Card variant="outlined">
        <CardContent>
          <List>
            {users.map(u => (
              <ListItem key={u._id} disablePadding>
                <ListItemText
                  primary={u.email}
                  secondary={u.name ? `— ${u.name}` : ''}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}
