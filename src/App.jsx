
// src/App.jsx
import { Link, Outlet } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function App() {
  return (
    <Box>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            MyContacts
          </Typography>
          <Button color="inherit" component={Link} to="/contacts">Contacts</Button>
          <Button color="inherit" component={Link} to="/users">Users</Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ mt: 3 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
