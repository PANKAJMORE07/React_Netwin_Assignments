import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const storedUser = localStorage.getItem("currentUser");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

  }, []);

  const signup = (email, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("User already exists");
      return false;
    }

    const newUser = { email, password };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");

    return true;

  };

  const login = (email, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      u => u.email === email && u.password === password
    );

    if (!validUser) {
      alert("Invalid credentials");
      return false;
    }

    localStorage.setItem("token", "fake-token");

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
      value={{
        user,
        signup,
        login,
        logout,
        isAuthenticated
      }}
    >

      {children}

    </AuthContext.Provider>

  );
};