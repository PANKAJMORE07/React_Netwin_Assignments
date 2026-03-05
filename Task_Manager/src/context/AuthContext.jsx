import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("currentUser");

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }

  }, []);

  const login = (username, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      u => u.username === username && u.password === password
    );

    if (!validUser) {
      alert("Invalid credentials");
      return false;
    }

    const token = "token_" + Date.now();

    localStorage.setItem("token", token);
    localStorage.setItem("currentUser", JSON.stringify(validUser));

    setUser(validUser);

    return true;
  };

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");

    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};