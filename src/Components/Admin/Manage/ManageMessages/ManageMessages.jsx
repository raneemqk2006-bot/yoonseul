import {
  Container,
  Grid,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
  Rating,
} from "@mui/material";

import { useMessages } from "../../../../Hooks/useMessages";

export default function ManageMessages() {
  const { messages, updatedStatus } = useMessages();

  return (
    <>
      <Container>
        <Grid container spacing={2}>
          {messages.map((msg) => {
            return (
              <Grid item xs={12} md={6} key={msg.id}>
                <Card>
                  <CardContent>
                    <Typography>Name: {msg.userName}</Typography>

                    <Typography>Email: {msg.userEmail}</Typography>

                    <Typography>Message: {msg.userMessage}</Typography>

                    <Rating value={Number(msg.userRating) || 0} readOnly />

                    <Typography>Status: {msg.status}</Typography>
                  </CardContent>

                  <CardActions>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => updatedStatus(msg.id, "rejected")}
                    >
                      Reject
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      onClick={() => updatedStatus(msg.id, "pending")}
                    >
                      Pending
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => updatedStatus(msg.id, "approved")}
                    >
                      Approve
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {messages.length === 0 && (
          <Typography textAlign="center">No messages yet.</Typography>
        )}
      </Container>
    </>
  );
}
