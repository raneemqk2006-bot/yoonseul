import { Box, List, ListItemButton, ListItem } from "@mui/material";
import { useAuth } from "../../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import GroupIcon from '@mui/icons-material/Group';
import ExtensionIcon from '@mui/icons-material/Extension';
import MailIcon from '@mui/icons-material/Mail';
import ListIcon from '@mui/icons-material/List';
import "./AdminLayout.css";

export default function Sidebar({ open, onClick }) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    return (
        <Box className={`admin-sidebar ${open ? "open" : "closed"}`}>
            {open && <h2>YOONSEUL</h2>}

            <List>
                <ListItem>
                    {open ? (
                        <>
                            <SpaceDashboardIcon />
                            <ListItemButton
                                className="sidebar-link"
                                onClick={() => navigate("/admin/dashboard")}
                            >
                                Dashboard
                            </ListItemButton>
                        </>
                    ) : (
                        <ListItemButton onClick={() => navigate("/admin/dashboard")}>
                            <SpaceDashboardIcon />
                        </ListItemButton>
                    )}
                </ListItem>

                <ListItem>
                    <ListItemButton onClick={onClick}>
                        <ListIcon />
                        {open && "Close Menu"}
                    </ListItemButton>
                </ListItem>

                <ListItem>
                    <GroupIcon />
                    {open && (
                        <ListItemButton
                            className="sidebar-link"
                            onClick={() => navigate("/admin/dashboard/users")}
                        >
                            Manage Users
                        </ListItemButton>
                    )}
                    {!open && (
                        <ListItemButton onClick={() => navigate("/admin/dashboard/users")}>
                            <GroupIcon />
                        </ListItemButton>
                    )}
                </ListItem>

                <ListItem>
                    <ExtensionIcon />
                    {open && (
                        <ListItemButton
                            className="sidebar-link"
                            onClick={() => navigate("/admin/dashboard/products")}
                        >
                            Manage Products
                        </ListItemButton>
                    )}
                    {!open && (
                        <ListItemButton onClick={() => navigate("/admin/dashboard/products")}>
                            <ExtensionIcon />
                        </ListItemButton>
                    )}
                </ListItem>

                <ListItem>
                    <MailIcon />
                    {open && (
                        <ListItemButton
                            className="sidebar-link"
                            onClick={() => navigate("/admin/dashboard/messages")}
                        >
                            Manage Messages
                        </ListItemButton>
                    )}
                    {!open && (
                        <ListItemButton onClick={() => navigate("/admin/dashboard/messages")}>
                            <MailIcon />
                        </ListItemButton>
                    )}
                </ListItem>

                <ListItem>
                    <ListItemButton
                        className="sidebar-link logout-link"
                        onClick={() => {
                            logout();
                            navigate("/log");
                        }}
                    >
                        {open ? "Log Out" : "Exit"}
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );
}
