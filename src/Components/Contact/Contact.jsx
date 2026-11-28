import {
  Typography,
  Container,
  Paper,
  Divider,
  Rating,
  TextField,
  Button,
  Box,
} from "@mui/material";
import Header from "../LayOut/Header";
import Footer from "../LayOut/Footer";
import { useMessages } from "../../Hooks/useMessages";
import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const { creatMessage } = useMessages();

  const [newMessage, setNewMessage] = useState({
    name: "",
    email: "",
    message: "",
    rating: 0,
  });

  const handleSendMessage = () => {
    creatMessage(newMessage);

    setNewMessage({
      name: "",
      email: "",
      message: "",
      rating: 0,
    });
  };

  return (
    <>
      <Header />

      <Box className="contact-page">
        <Box className="contact-heading">
          <Typography className="contact-eyebrow">
            WE WOULD LOVE TO HEAR FROM YOU
          </Typography>

          <Typography className="contact-title">
            Let's Stay <span>Connected.</span>
          </Typography>

          <Typography className="contact-description">
            Your thoughts matter to us. Share your experience, ask a question,
            or simply say hello.
          </Typography>
        </Box>

        <Container maxWidth="md">
          <Paper elevation={0} className="contact-card">
            <Box className="contact-card-heading">
              <Typography className="contact-form-title">
                Get in Touch
              </Typography>

              <Typography className="contact-form-subtitle">
                Fill in the details below and we'll be happy to hear from you.
              </Typography>
            </Box>

            <Divider className="contact-divider" />

            <Box className="contact-form">
              <TextField
                label="Your Name"
                fullWidth
                required
                value={newMessage.name}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    name: e.target.value,
                  })
                }
              />

              <TextField
                label="Email Address"
                type="email"
                fullWidth
                required
                value={newMessage.email}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    email: e.target.value,
                  })
                }
              />

              <TextField
                label="Your Message"
                fullWidth
                required
                multiline
                rows={5}
                value={newMessage.message}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    message: e.target.value,
                  })
                }
              />

              <Box className="contact-rating">
                <Typography>How was your experience with YOONSEUL?</Typography>

                <Rating
                  value={Number(newMessage.rating)}
                  onChange={(e, newValue) =>
                    setNewMessage({
                      ...newMessage,
                      rating: newValue,
                    })
                  }
                />
              </Box>

              <Button
                variant="contained"
                className="contact-submit"
                onClick={handleSendMessage}
              >
                Send Message
              </Button>
            </Box>
          </Paper>
        </Container>

        <Typography className="contact-bottom-note">
          WITH LOVE, YOONSEUL
        </Typography>
      </Box>

      <Footer />
    </>
  );
}
