import { useContext, useDebugValue } from "react";
import AuthContext, { AuthContextType } from "@/app/components/Context/AuthProvider";

// 🔹 Hook برای دسترسی به AuthContext
const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth باید داخل AuthProvider استفاده شود.");
  }

  // Debug برای React DevTools
  useDebugValue(context.auth, (auth) =>
    auth?.user ? "✅ Logged In" : "🚪 Logged Out"
  );

  return context;
};

export default useAuth;
