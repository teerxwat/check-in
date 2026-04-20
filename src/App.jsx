import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login.jsx";
import Home from "./pages/formInfo.jsx";
import Report from "./pages/Report.jsx";
import List from "./pages/ilts.jsx";
import EditForm from "./pages/edit.jsx";
import Setting from "./pages/Setting.jsx";
import PrivateRoute from "./utils/PrivateRoute.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/home"
          element={
            <PrivateRoute role="employee">
              <Home />
            </PrivateRoute>
          }
        />

        {/* ✅ ให้ role ตรงกับคนที่กดเข้า */}
        <Route
          path="/setting"
          element={
            <PrivateRoute role="admin">
              <Setting />
            </PrivateRoute>
          }
        />

        <Route
          path="/listRoom"
          element={
            <PrivateRoute role="admin">
              <Report />
            </PrivateRoute>
          }
        />

        <Route
          path="/listedit"
          element={
            <PrivateRoute role="employee">
              <List />
            </PrivateRoute>
          }
        />

        <Route
          path="/edit/:bookingId"
          element={
            <PrivateRoute role="employee">
              <EditForm />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
