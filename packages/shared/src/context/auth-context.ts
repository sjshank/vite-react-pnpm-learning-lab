import {createContext, useContext} from "react";

export type AuthState = {
  isLoggedIn: boolean;
  logout: () => void;
};

export const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("AuthContext provider is missing");
  }

  return context;
}
