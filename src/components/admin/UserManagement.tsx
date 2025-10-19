import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Alert,
  Tooltip,
  Badge,
  Grid
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  AdminPanelSettings as AdminIcon,
  Person as PersonIcon,
  Shield as ShieldIcon,
  PersonAdd as PersonAddIcon
} from '@mui/icons-material';
import { UserProfile } from '@/types';
import { db } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { pl } from 'date-fns/locale';

interface UserManagementProps {
  onClose?: () => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ onClose }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [editUser, setEditUser] = useState<UserProfile | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserProfile | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Form state for editing user
  const [editForm, setEditForm] = useState({
    full_name: '',
    is_admin: false,
    can_edit: false,
    can_delete: false,
    notes: '',
    is_active: true
  });

  // Form state for adding new user
  const [addForm, setAddForm] = useState({
    email: '',
    full_name: '',
    password: '',
    is_admin: false,
    can_edit: true,
    can_delete: false,
    notes: ''
  });

  useEffect(() => {
    loadUsers();
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const profile = await db.getUserProfile();
      setCurrentUser(profile);
    } catch (error) {
      console.error('Error loading current user:', error);
    }
  };

  const loadUsers = async () => {
    try {
      setLoading(true);
      const userData = await db.getUserProfiles();
      setUsers(userData || []);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error('Błąd podczas ładowania użytkowników');
    } finally {
      setLoading(false);
    }
  };

  const isMainAdmin = (user: UserProfile) => {
    return user.email === 'admin@example.com';
  };

  const canDeleteUser = (user: UserProfile) => {
    return !isMainAdmin(user) && user.id !== currentUser?.id;
  };

  const canEditUserPermissions = (user: UserProfile) => {
    return !isMainAdmin(user);
  };

  const handleEditUser = (user: UserProfile) => {
    setEditUser(user);
    setEditForm({
      full_name: user.full_name || '',
      is_admin: user.is_admin,
      can_edit: user.can_edit,
      can_delete: user.can_delete,
      notes: user.notes || '',
      is_active: user.is_active
    });
    setEditDialogOpen(true);
  };

  const handleAdminToggle = (checked: boolean) => {
    setEditForm(prev => ({
      ...prev,
      is_admin: checked,
      // Automatycznie włączaj pozostałe uprawnienia gdy użytkownik zostaje adminem
      can_edit: checked || prev.can_edit,
      can_delete: checked || prev.can_delete
    }));
  };

  const handleAddAdminToggle = (checked: boolean) => {
    setAddForm(prev => ({
      ...prev,
      is_admin: checked,
      // Automatycznie włączaj pozostałe uprawnienia gdy użytkownik zostaje adminem
      can_edit: checked || prev.can_edit,
      can_delete: checked || prev.can_delete
    }));
  };

  const handleSaveUser = async () => {
    if (!editUser) return;

    try {
      await db.updateUserProfile(editUser.id, editForm);
      toast.success('Użytkownik został zaktualizowany');
      setEditDialogOpen(false);
      setEditUser(null);
      loadUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Błąd podczas aktualizacji użytkownika');
    }
  };

  const handleAddUser = async () => {
    try {
      if (!addForm.email || !addForm.password) {
        toast.error('Email i hasło są wymagane');
        return;
      }

      // Create user using existing API structure
      await db.createUser(
        addForm.email, 
        addForm.password, 
        addForm.full_name || addForm.email,
        addForm.is_admin ? 'admin' : 'developer'
      );

      // Additional profile update if needed (for custom permissions)
      if (!addForm.is_admin && (!addForm.can_edit || addForm.can_delete)) {
        // Find the created user and update their permissions
        const users = await db.getUserProfiles();
        const newUser = users.find(u => u.email === addForm.email);
        if (newUser) {
          await db.updateUserPermissions(newUser.id, {
            can_edit: addForm.can_edit,
            can_delete: addForm.can_delete
          });
        }
      }

      toast.success('Użytkownik został utworzony');
      setAddDialogOpen(false);
      setAddForm({
        email: '',
        full_name: '',
        password: '',
        is_admin: false,
        can_edit: true,
        can_delete: false,
        notes: ''
      });
      loadUsers();
    } catch (error) {
      console.error('Error creating user:', error);
      toast.error('Błąd podczas tworzenia użytkownika');
    }
  };

  const handleDeleteUser = (user: UserProfile) => {
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete) return;

    try {
      await db.deactivateUser(userToDelete.id);
      toast.success('Użytkownik został dezaktywowany');
      setDeleteDialogOpen(false);
      setUserToDelete(null);
      loadUsers();
    } catch (error) {
      console.error('Error deactivating user:', error);
      toast.error('Błąd podczas dezaktywacji użytkownika');
    }
  };

  const handleActivateUser = async (user: UserProfile) => {
    try {
      await db.activateUser(user.id);
      toast.success('Użytkownik został aktywowany');
      loadUsers();
    } catch (error) {
      console.error('Error activating user:', error);
      toast.error('Błąd podczas aktywacji użytkownika');
    }
  };

  const getRoleChips = (user: UserProfile) => {
    const chips = [];
    
    if (user.is_admin) {
      chips.push(
        <Chip
          key="admin"
          icon={<AdminIcon />}
          label="Administrator"
          color="error"
          size="small"
          sx={{ mr: 0.5, mb: 0.5 }}
        />
      );
    }
    
    if (user.can_edit) {
      chips.push(
        <Chip
          key="edit"
          icon={<EditIcon />}
          label="Edycja"
          color="primary"
          size="small"
          sx={{ mr: 0.5, mb: 0.5 }}
        />
      );
    }
    
    if (user.can_delete) {
      chips.push(
        <Chip
          key="delete"
          icon={<DeleteIcon />}
          label="Usuwanie"
          color="warning"
          size="small"
          sx={{ mr: 0.5, mb: 0.5 }}
        />
      );
    }

    if (chips.length === 0) {
      chips.push(
        <Chip
          key="view"
          icon={<PersonIcon />}
          label="Tylko odczyt"
          color="default"
          size="small"
          sx={{ mr: 0.5, mb: 0.5 }}
        />
      );
    }

    return chips;
  };

  const getLastLoginText = (lastLogin?: string) => {
    if (!lastLogin) return 'Nigdy';
    
    try {
      return formatDistanceToNow(new Date(lastLogin), { 
        addSuffix: true, 
        locale: pl 
      });
    } catch {
      return 'Nieznane';
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Typography>Ładowanie użytkowników...</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ShieldIcon color="primary" />
              <Typography variant="h5" component="h2">
                Zarządzanie użytkownikami
              </Typography>
              <Badge badgeContent={users.length} color="primary">
                <PersonIcon />
              </Badge>
            </Box>
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
              onClick={() => setAddDialogOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              Dodaj użytkownika
            </Button>
          </Box>

          {users.length === 0 ? (
            <Alert severity="info">
              Brak użytkowników w systemie.
            </Alert>
          ) : (
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Użytkownik</TableCell>
                    <TableCell>Role i uprawnienia</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Ostatnie logowanie</TableCell>
                    <TableCell>Utworzono</TableCell>
                    <TableCell align="center">Akcje</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {user.full_name || 'Brak nazwy'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {user.email}
                          </Typography>
                          {user.notes && (
                            <Typography variant="caption" color="text.secondary">
                              {user.notes}
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                          {getRoleChips(user)}
                        </Box>
                      </TableCell>
                      <TableCell>
                        {user.is_active ? (
                          <Chip label="Aktywny" color="success" size="small" />
                        ) : (
                          <Chip label="Nieaktywny" color="default" size="small" />
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {getLastLoginText(user.last_login)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(user.created_at).toLocaleDateString('pl-PL')}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <Tooltip title={isMainAdmin(user) ? "Administrator główny - nie można edytować uprawnień" : "Edytuj użytkownika"}>
                            <IconButton
                              size="small"
                              onClick={() => handleEditUser(user)}
                              color="primary"
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          {user.is_active ? (
                            <Tooltip title={!canDeleteUser(user) ? "Nie można dezaktywować tego użytkownika" : "Dezaktywuj użytkownika"}>
                              <span>
                                <IconButton
                                  size="small"
                                  onClick={() => handleDeleteUser(user)}
                                  color="warning"
                                  disabled={!canDeleteUser(user)}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </span>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Aktywuj użytkownika">
                              <IconButton
                                size="small"
                                onClick={() => handleActivateUser(user)}
                                color="success"
                              >
                                <PersonIcon />
                              </IconButton>
                            </Tooltip>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Edytuj użytkownika: {editUser?.full_name || editUser?.email}
        </DialogTitle>
        <DialogContent>
          {editUser && isMainAdmin(editUser) && (
            <Alert severity="info" sx={{ mb: 2 }}>
              To jest główny administrator systemu. Nie można zmieniać jego uprawnień.
            </Alert>
          )}
          
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Imię i nazwisko"
              value={editForm.full_name}
              onChange={(e) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Notatki"
              value={editForm.notes}
              onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
              multiline
              rows={2}
              sx={{ mb: 3 }}
            />

            <Typography variant="h6" sx={{ mb: 2 }}>Uprawnienia</Typography>
            
            <FormControlLabel
              control={
                <Switch
                  checked={editForm.is_admin}
                  onChange={(e) => handleAdminToggle(e.target.checked)}
                  disabled={editUser ? !canEditUserPermissions(editUser) : false}
                />
              }
              label="Administrator (pełne uprawnienia)"
              sx={{ display: 'block', mb: 1 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={editForm.can_edit}
                  onChange={(e) => setEditForm(prev => ({ ...prev, can_edit: e.target.checked }))}
                  disabled={editForm.is_admin || (editUser ? !canEditUserPermissions(editUser) : false)}
                />
              }
              label="Możliwość edycji nieruchomości i inwestycji"
              sx={{ display: 'block', mb: 1 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={editForm.can_delete}
                  onChange={(e) => setEditForm(prev => ({ ...prev, can_delete: e.target.checked }))}
                  disabled={editForm.is_admin || (editUser ? !canEditUserPermissions(editUser) : false)}
                />
              }
              label="Możliwość usuwania nieruchomości i inwestycji"
              sx={{ display: 'block', mb: 2 }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={editForm.is_active}
                  onChange={(e) => setEditForm(prev => ({ ...prev, is_active: e.target.checked }))}
                  disabled={editUser ? !canDeleteUser(editUser) : false}
                />
              }
              label="Konto aktywne"
              sx={{ display: 'block' }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={handleSaveUser} variant="contained">
            Zapisz zmiany
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete User Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Dezaktywacja użytkownika</DialogTitle>
        <DialogContent>
          <Typography>
            Czy na pewno chcesz dezaktywować użytkownika {userToDelete?.full_name || userToDelete?.email}?
          </Typography>
          <Alert severity="warning" sx={{ mt: 2 }}>
            Użytkownik zostanie dezaktywowany, ale jego dane zostaną zachowane. 
            Możesz go ponownie aktywować w przyszłości.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={confirmDeleteUser} color="warning" variant="contained">
            Dezaktywuj
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add User Dialog */}
      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Dodaj nowego użytkownika
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Adres email"
                  type="email"
                  value={addForm.email}
                  onChange={(e) => setAddForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Hasło"
                  type="password"
                  value={addForm.password}
                  onChange={(e) => setAddForm(prev => ({ ...prev, password: e.target.value }))}
                  required
                  helperText="Minimum 8 znaków"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Imię i nazwisko"
                  value={addForm.full_name}
                  onChange={(e) => setAddForm(prev => ({ ...prev, full_name: e.target.value }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notatki"
                  value={addForm.notes}
                  onChange={(e) => setAddForm(prev => ({ ...prev, notes: e.target.value }))}
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>

            <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>Uprawnienia</Typography>
            
            <FormControlLabel
              control={
                <Switch
                  checked={addForm.is_admin}
                  onChange={(e) => handleAddAdminToggle(e.target.checked)}
                />
              }
              label="Administrator (pełne uprawnienia)"
              sx={{ display: 'block', mb: 1 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={addForm.can_edit}
                  onChange={(e) => setAddForm(prev => ({ ...prev, can_edit: e.target.checked }))}
                  disabled={addForm.is_admin}
                />
              }
              label="Możliwość edycji nieruchomości i inwestycji"
              sx={{ display: 'block', mb: 1 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={addForm.can_delete}
                  onChange={(e) => setAddForm(prev => ({ ...prev, can_delete: e.target.checked }))}
                  disabled={addForm.is_admin}
                />
              }
              label="Możliwość usuwania nieruchomości i inwestycji"
              sx={{ display: 'block', mb: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDialogOpen(false)}>
            Anuluj
          </Button>
          <Button onClick={handleAddUser} variant="contained">
            Dodaj użytkownika
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserManagement;
