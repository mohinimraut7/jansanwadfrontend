import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";
import { getCurrentUser } from "../utils/roles";
import { AuthContext } from "./authContextObject";

// Redux auth slice हाच source of truth; context फक्त user आणि logout सोप्या पद्धतीने देतो
export function AuthProvider({ children }) {
  const reduxUser = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const value = useMemo(() => {
    const user = getCurrentUser(reduxUser);
    const signOut = () => {
      dispatch(logout());
      navigate("/login");
    };
    return { user, signOut };
  }, [reduxUser, dispatch, navigate]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
