import { useState, createContext } from "react";
import { useAuth } from "../Hooks/useAuth";
import toast from "react-hot-toast";
import { UsersContext } from "./UsersContext";

export const UsersProvider = ({ children }) => {
  const { users, setUsers, getAllUsers } = useAuth();

  const deleteUser = async (id) => {
    try {
      const updatedUsers = users.filter((user) => user.id !== id);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      toast.success("user deleted successfully");
    } catch (error) {
      toast.error(error);
      console.log(error);
      return;
    }
  };
  const updatedUser = async (id, newData) => {
    try {
      const existingUser = users.find((user) => user.id === id);
      if (!existingUser) {
        toast.error("user not found!");
        return;
      }
      if (!newData) {
        toast.error("please update!");
        return;
      }
      const updatedUsers = users.map((user) =>
        user.id === id ? { ...user, role: newData } : user,
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      toast.success("user role updated");
    } catch (error) {
      toast.error(error);
      console.log(error);
      return;
    }
  };

  return (
    <UsersContext.Provider
      value={{
        deleteUser,
        updatedUser,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};
