//tao ra thang createBrowserRouter gom 3 route: /login, /dashboard, /profile
// /dashboard va /profile chi truy cap duoc khi da login, neu chua login thi se bi redirect ve /login
// su dung useAuthStore de kiem tra xem da login chua

import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
]);
