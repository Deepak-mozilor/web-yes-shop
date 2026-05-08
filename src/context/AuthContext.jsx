import { createContext, useState, useEffect } from "react";
import { redirect } from "react-router-dom";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load logged-in user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("webyesshop_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Get all registered users from localStorage
  const getUsers = () => {
    const users = localStorage.getItem("webyesshop_users");
    return users ? JSON.parse(users) : [];
  };

  // Save users list to localStorage
  const saveUsers = (users) => {
    localStorage.setItem("webyesshop_users", JSON.stringify(users));
  };

  const signup = (name, email, password) => {
    const users = getUsers();
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }
    const newUser = { name, email, password };
    saveUsers([...users, newUser]);
    const sessionUser = { name, email };
    setUser(sessionUser);
    localStorage.setItem("webyesshop_user", JSON.stringify(sessionUser));
    return { success: true };
  };

  const login = (email, password) => {
    const users = getUsers();
    const match = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!match) {
      return { success: false, message: "Incorrect email or password." };
    }
    const sessionUser = { name: match.name, email: match.email };
    setUser(sessionUser);
    localStorage.setItem("webyesshop_user", JSON.stringify(sessionUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("webyesshop_user");
    
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;