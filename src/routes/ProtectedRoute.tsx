import { Navigate } from "react-router-dom";
import { useAppStore } from "../app/store";

export default function ProtectedRoute({ children }: any) {
  const user = useAppStore((s) => s.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
