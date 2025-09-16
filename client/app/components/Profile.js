"use client";

import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../lib/store";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <div>
      {user ? (
        <div>
          <p>Xin chào, {user.name}!</p>
          <button onClick={() => dispatch(logout())}>Đăng xuất</button>
        </div>
      ) : (
        <button onClick={() => dispatch(login({ name: "Chị Đẹp" }))}>
          Đăng nhập
        </button>
      )}
    </div>
  );
}
