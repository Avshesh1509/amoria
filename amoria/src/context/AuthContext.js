"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "@/lib/supabase";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(true);
      useEffect(() => {

    // Current Session
    const getSession = async () => {

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {

        setUser({
          id: session.user.id,
          email: session.user.email,
          name:
            session.user.user_metadata?.name || "",
          isAdmin:
            session.user.email?.toLowerCase() ===
            "avneetkaur162006@gmail.com",
        });

      }

      setLoading(false);
    };

    getSession();

    // Listen for Login / Logout
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {

        if (session?.user) {

          setUser({
            id: session.user.id,
            email: session.user.email,
            name:
              session.user.user_metadata?.name || "",
            isAdmin:
              session.user.email?.toLowerCase() ===
              "avneetkaur162006@gmail.com",
          });

        } else {

          setUser(null);

        }
      }
    );

    return () => subscription.unsubscribe();

  }, []);
    const login = async (email, password) => {

    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    return error;
  };

  const logout = async () => {

    await supabase.auth.signOut();

    setUser(null);

  };

  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-purple-700">
          Loading...
        </h2>
      </div>
    );

  }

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

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }

  return context;

}