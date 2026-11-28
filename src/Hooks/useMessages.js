import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export const useMessages = () => {
    const [messages, setMessages] = useState(
        JSON.parse(localStorage.getItem("messages")) || []
    );

    const [approvedMessages, setApprovedMessages] = useState([]);

    const creatMessage = (data) => {
        try {
            if (!data.name || !data.message) {
                toast.error("Please write your name and opinion");
                return;
            }

            const newMessage = {
                userName: data.name,
                userEmail: data.email,
                userMessage: data.message,
                userRating: data.rating,
                id: Date.now(),
                status: "pending",
            };

            const newMessages = [...messages, newMessage];

            setMessages(newMessages);
            localStorage.setItem("messages", JSON.stringify(newMessages));

            toast.success("Your message sent to admin review!");
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    const updatedStatus = (id, newStatus) => {
        const newMessages = messages.map((msg) =>
            msg.id === id ? { ...msg, status: newStatus } : msg
        );

        setMessages(newMessages);
        localStorage.setItem("messages", JSON.stringify(newMessages));
    };

    const getApprovedMessages = () => {
        const approved = messages.filter(
            (msg) => msg.status === "approved"
        );

        setApprovedMessages(approved);
    };

    useEffect(() => {
        getApprovedMessages();
    }, [messages]);

    return {
        messages,
        approvedMessages,
        creatMessage,
        updatedStatus,
    };
};
