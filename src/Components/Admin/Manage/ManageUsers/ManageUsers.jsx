import {
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Paper
} from "@mui/material";
import { useAuth } from "../../../../Hooks/useAuth";
import { useUsers } from "../../../../Hooks/useUsers";
import Register from "../../../../Components/Auth/Registre";
import { useState } from "react";
import "../../Sidebar/AdminLayout.css"

export default function ManageUsers() {
  const { users } = useAuth();
  const { deleteUser, updatedUser } = useUsers();
  const [role, setNewRole] = useState("");
  const [isUpdated, setIsUpdated] = useState(null);

  const handleSave = () => {
    updatedUser(isUpdated, role);
    setIsUpdated(null);
  };
  const [openForm, setOpenForm] = useState(false);
  console.log(isUpdated);
  console.log(role);
  console.log(users);
  return (
    <>
      <Box className="manage-users">
        <Box className="manage-users-header">
          <Typography className="manage-users-title">Manage Users</Typography>

          <Button
            variant="contained"
            className="add-user-btn"
            onClick={() => setOpenForm(!openForm)}
          >
            {openForm ? "Close Form" : "Add User"}
          </Button>
        </Box>

        {openForm && (
          <Paper className="register-form">
            <Register />
          </Paper>
        )}

        <TableContainer component={Paper} className="users-table-container">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map((user, idx) => (
                <TableRow key={user.id}>
                  <TableCell>{idx + 1}</TableCell>

                  <TableCell>{user.name}</TableCell>

                  <TableCell>{user.email}</TableCell>

                  <TableCell>
                    {isUpdated === user.id ? (
                      <FormControl fullWidth size="small">
                        <InputLabel>Role</InputLabel>

                        <Select
                          value={role}
                          label="Role"
                          onChange={(e) => setNewRole(e.target.value)}
                        >
                          <MenuItem value="user">User</MenuItem>

                          <MenuItem value="admin">Admin</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                      user.role
                    )}
                  </TableCell>

                  <TableCell>
                    {isUpdated === user.id ? (
                      <>
                        <Button
                          color="success"
                          variant="contained"
                          size="small"
                          onClick={handleSave}
                        >
                          Save
                        </Button>

                        <Button
                          color="warning"
                          variant="contained"
                          size="small"
                          onClick={() => setIsUpdated(null)}
                          sx={{ ml: 1 }}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button
                        color="info"
                        variant="contained"
                        size="small"
                        onClick={() => {
                          setIsUpdated(user.id);
                          setNewRole(user.role);
                        }}
                      >
                        Edit
                      </Button>
                    )}

                    <Button
                      color="error"
                      variant="contained"
                      size="small"
                      onClick={() => deleteUser(user.id)}
                      sx={{ ml: 1 }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}
