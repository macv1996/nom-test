import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({ name: '', email: '', role: '' });

  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("access_token") || null
  );

  const login = (data) => {
    localStorage.setItem("access_token", data.access_token);
    setAccessToken(data.access_token);
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setAccessToken(null);
  };

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "access_token") {
        setAccessToken(event.newValue);
      }
    };
    const getUser = async () => {
      if (!accessToken) return;
      try {
        const response = await fetch("http://localhost:3000/api/v1/users/me", {
          headers: {
            "Authorization": `Bearer ${accessToken}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch user"); 
        }
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        alert(error.message);
      }
    };

    getUser();

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [accessToken]);


  return (
    <AuthContext.Provider value={{ accessToken, userData, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);