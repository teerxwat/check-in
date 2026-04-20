import { useEffect, useMemo, useState } from "react";
import "../style/ReportLight.css";
import { logout } from "../utils/auth";
import { isTokenExpired } from "../utils/checkToken";
import Navbar from "../components/Navbar";

import BookingTable from "../components/BookingTable";
import BookingLineChart from "../components/BookingLineChart";
import ConfigModal from "../components/ConfigModal";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";

function Report() {
  const [data, setData] = useState({ checked_in: [], not_checked_in: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [configOpen, setConfigOpen] = useState(false);
  const [query, setQuery] = useState("");

  // ✅ token guard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || isTokenExpired(token)) logout();
  }, []);

  // ✅ fetch tables (same API)
  useEffect(() => {
    let intervalId;

    const fetchCheckIn = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://163.44.196.172:8882/api/checkin/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          alert("Session หมดอายุ กรุณา login ใหม่");
          logout();
          return;
        }

        if (!res.ok) throw new Error("Failed to fetch data");
        const result = await res.json();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err?.message || "Fetch error");
      } finally {
        setLoading(false);
      }
    };

    fetchCheckIn();
    intervalId = setInterval(fetchCheckIn, 3000);
    return () => clearInterval(intervalId);
  }, []);

  const stats = useMemo(() => {
    const ci = data.checked_in?.length || 0;
    const nci = data.not_checked_in?.length || 0;
    const total = ci + nci;
    const rooms = new Set([
      ...(data.checked_in || []).map((x) => x.room_number),
      ...(data.not_checked_in || []).map((x) => x.room_number),
    ]).size;

    return { ci, nci, total, rooms };
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    const filterList = (list) =>
      (list || []).filter((x) => {
        const s = [
          x.check_in_booking_id,
          x.check_in_first_name,
          x.check_in_last_name,
          x.check_in_date,
          x.room_number,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return s.includes(q);
      });

    return {
      checked_in: filterList(data.checked_in),
      not_checked_in: filterList(data.not_checked_in),
    };
  }, [data, query]);

  if (loading)
    return (
      <div className="pg-wrap">
        <div className="pg-loading">Loading...</div>
      </div>
    );
  if (error)
    return (
      <div className="pg-wrap">
        <div className="pg-error">⚠ {error}</div>
      </div>
    );

  return (
    <>
      <Navbar />
      <div className="pg-wrap">
        {/* <Topbar
          breadcrumb="Pages / Main Dashboard"
          title="Main Dashboard"
          query={query}
          onQueryChange={setQuery}
          onOpenConfig={() => setConfigOpen(true)}
          onLogout={logout}
        /> */}
        {/* <h2>Dashboard</h2> */}

        <section className="stats-row">
          <StatCard label="Checked-in" value={stats.ci} icon="check" />
          <StatCard label="Not-check-in" value={stats.nci} icon="x" />
          <StatCard label="Total bookings" value={stats.total} icon="sum" />
          <StatCard label="Rooms" value={stats.rooms} icon="room" />
        </section>

        <section className="grid-main">
          <div className="card card-table">
            <div className="card-head">
              <div className="card-title">Check-in Table</div>
              <div className="pill pill-green">
                {filtered.checked_in.length} items
              </div>
            </div>
            <div className="card-body">
              <BookingTable bookings={filtered.checked_in} theme="light" />
            </div>
          </div>

          <div className="card card-table">
            <div className="card-head">
              <div className="card-title">Not-check-in Table</div>
              <div className="pill pill-red">
                {filtered.not_checked_in.length} items
              </div>
            </div>
            <div className="card-body">
              <BookingTable bookings={filtered.not_checked_in} theme="light" />
            </div>
          </div>
          <div className="card card-chart">
            <div className="card-head">
              <div>
                <div className="card-title">Last 7 days</div>
                <div className="card-sub">checked_in vs not_checked_in</div>
              </div>
              <button
                className="icon-btn"
                onClick={() => setConfigOpen(true)}
                aria-label="Open config"
              >
                ⚙
              </button>
            </div>
            <div className="card-body">
              <BookingLineChart />
            </div>
          </div>
        </section>

        <ConfigModal open={configOpen} onClose={() => setConfigOpen(false)} />
      </div>
    </>
  );
}

export default Report;
