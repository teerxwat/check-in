export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user_type");

  // ✅ ป้องกัน redirect ซ้ำ
  if (window.location.pathname !== "/") {
    window.location.href = "/";
  }
}
