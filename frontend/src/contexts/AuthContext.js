import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isCreator, setIsCreator] = useState(false);

  const login = (email, password, creator = false) => {
    // This would normally be an API call
    setCurrentUser({ email });
    setIsCreator(creator);
    return Promise.resolve();
  };

  const register = (email, password, creator = false) => {
    // This would normally be an API call
    setCurrentUser({ email });
    setIsCreator(creator);
    return Promise.resolve();
  };

  const logout = () => {
    setCurrentUser(null);
    setIsCreator(false);
  };

  const value = {
    currentUser,
    isCreator,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}