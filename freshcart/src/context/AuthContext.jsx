import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

function readToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const { exp } = jwtDecode(token);
    if (exp && exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return null;
    }
    return token;
  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readToken);

  const user = token ? jwtDecode(token) : null; // { id, name, role }

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
