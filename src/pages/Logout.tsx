import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useUserStore } from "@/stores/UserStore";
import { useSocket } from "@/hooks/useSocket";

const Logout = () => {
  const navigate = useNavigate();
  const clearUser = useUserStore((s) => s.clearUser);
  const { socket } = useSocket();

  useEffect(() => {
    socket?.emit("logout");
    socket?.disconnect();
    localStorage.clear();
    clearUser();

    navigate("/login", { replace: true });
  }, []);

  return null; // không render UI
};

export default Logout;
