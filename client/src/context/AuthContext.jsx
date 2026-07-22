import { createContext, useContext, useState } from "react";
import socket from "../services/socket";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const login = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setUser(userData);

    // Connect Socket
    socket.connect();

    // Join personal room
    socket.emit("join", userData._id);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Disconnect Socket
    socket.disconnect();

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
