import "../style/Topbar.css";

export default function Topbar({
  breadcrumb = "Pages / Main Dashboard",
  title = "Main Dashboard",
  query,
  onQueryChange,
  onOpenConfig,
  onLogout,
}) {
  return (
    <header className="tb-wrap">
      <div className="tb-left">
        <div className="tb-breadcrumb">{breadcrumb}</div>
        <div className="tb-title">{title}</div>
      </div>

      <div className="tb-right">
        <button className="tb-logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
