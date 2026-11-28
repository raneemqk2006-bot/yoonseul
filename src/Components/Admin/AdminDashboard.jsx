import {
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
} from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useMessages } from "../../Hooks/useMessages";
import { useProducts } from "../../Hooks/useProducts";
import "./Sidebar/AdminLayout.css";

export default function AdminDashBoard() {
    const { currentUser, users } = useAuth();
    const { messages } = useMessages();
    const { products } = useProducts();

    const stats = [
        {
            title: "Total Users",
            value: users?.length || 0,
        },
        {
            title: "Total Products",
            value: products?.length || 0,
        },
        {
            title: "Total Messages",
            value: messages?.length || 0,
        },
        {
            title: "Pending Messages",
            value: messages?.filter(
                (msg) => msg.status === "pending"
            ).length || 0,
        },
    ];

    return (
        <Box className="dashboard-home">
            <Typography className="admin-welcome">
                Welcome back, {currentUser?.name}!
            </Typography>

            <Typography className="dashboard-subtitle">
                Here's what's happening in your store today.
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
                {stats.map((item) => (
                    <Grid item xs={12} sm={6} md={3} key={item.title}>
                        <Card className="dashboard-card">
                            <CardContent>
                                <Typography className="dashboard-card-title">
                                    {item.title}
                                </Typography>

                                <Typography className="dashboard-card-value">
                                    {item.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
