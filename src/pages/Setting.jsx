import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import Toast from "../components/Toast";
import "../style/setting.css";

// ============================
// ภาษาไทย (ข้อความทั้งหมด)
// ============================
const TH = {
  pageTitle: "ตั้งค่า",
  pageDesc: "จัดการข้อมูลห้องพักและประเภทห้อง (เพิ่ม/แก้ไข/ลบ)",

  searchRooms: "ค้นหาห้อง",
  searchRoomsPh: "ค้นหาเลขห้อง / ชั้น / หมายเหตุ...",
  status: "สถานะ",
  statusAll: "ทั้งหมด",
  statusAvail: "เช็คอินแล้ว",
  statusUnavail: "ยังไม่ได้เช็คอิน",

  searchTypes: "ค้นหาประเภทห้อง",
  searchTypesPh: "ค้นหาชื่อประเภท / จำนวนคน / เตียง / ราคา...",

  reload: "รีโหลด",
  clear: "ล้างค่า",

  rooms: "ห้องพัก",
  types: "ประเภทห้อง",
  items: "รายการ",
  loading: "กำลังโหลด...",

  addRoom: "+ เพิ่มห้อง",
  addType: "+ เพิ่มประเภทห้อง",

  // ตารางห้อง
  colId: "ID",
  colRoomNo: "เลขห้อง",
  colFloor: "ชั้น",
  colType: "ประเภทห้อง",
  colStatus: "สถานะ",
  colNote: "หมายเหตุ",
  colActions: "จัดการ",

  // ตารางประเภทห้อง
  colTypeName: "ชื่อประเภท",
  colCapacity: "จำนวนคน",
  colBed: "ประเภทเตียง",
  colBasePrice: "ราคาเริ่มต้น",

  // ปุ่มทั่วไป
  edit: "แก้ไข",
  del: "ลบ",
  noData: "ไม่มีข้อมูล",

  // Modal ห้อง
  createRoomTitle: "เพิ่มห้อง",
  editRoomTitle: (id) => `แก้ไขห้อง #${id}`,
  roomNoLabel: "เลขห้อง",
  floorLabel: "ชั้น (ตัวเลข)",
  roomTypeLabel: "ประเภทห้อง",
  selectType: "-- เลือกประเภทห้อง --",
  statusLabel: "สถานะ",
  noteLabel: "หมายเหตุ (ใส่หรือไม่ใส่ก็ได้)",
  notePh: "หมายเหตุ...",

  btnCreateRoom: "เพิ่มห้อง",
  btnUpdateRoom: "บันทึกการแก้ไข",

  // Modal ประเภทห้อง
  createTypeTitle: "เพิ่มประเภทห้อง",
  editTypeTitle: (id) => `แก้ไขประเภทห้อง #${id}`,
  typeNameLabel: "ชื่อประเภทห้อง",
  capacityLabel: "จำนวนคน (ตัวเลข)",
  bedTypeLabel: "ประเภทเตียง",
  selectBed: "-- เลือกประเภทเตียง --",
  basePriceLabel: "ราคาเริ่มต้น (ตัวเลข/ทศนิยม)",
  basePricePh: "เช่น 1200 หรือ 1200.50",

  btnCreateType: "เพิ่มประเภท",
  btnUpdateType: "บันทึกการแก้ไข",

  // ยืนยันการลบ
  confirmDeleteTitle: "ยืนยันการลบ",
  cancel: "ยกเลิก",
  delete: "ลบ",
  deleteAsk: (label) => `ต้องการลบ "${label}" ใช่หรือไม่?`,
  deleteWarn: "การลบไม่สามารถย้อนกลับได้",

  // Toast
  processing: "กำลังดำเนินการ...",
  failed: "ไม่สำเร็จ",
  invalid: "ข้อมูลไม่ถูกต้อง",
  loadRoomsFail: "โหลดข้อมูลห้องไม่สำเร็จ",
  loadTypesFail: "โหลดข้อมูลประเภทห้องไม่สำเร็จ",
  createdRoom: "เพิ่มห้องสำเร็จ ✅",
  updatedRoom: "แก้ไขห้องสำเร็จ ✅",
  createdType: "เพิ่มประเภทห้องสำเร็จ ✅",
  updatedType: "แก้ไขประเภทห้องสำเร็จ ✅",
  deleted: "ลบสำเร็จ ✅",

  // Validation ไทย
  vRoomNoReq: "กรุณากรอกเลขห้อง",
  vRoomNoLen: "เลขห้องยาวได้ไม่เกิน 10 ตัวอักษร",
  vFloorInt: "ชั้นต้องเป็นตัวเลขจำนวนเต็ม",
  vSelectType: "กรุณาเลือกประเภทห้อง",
  vStatus01: "สถานะต้องเป็น 0 หรือ 1",
  vTypeNameReq: "กรุณากรอกชื่อประเภทห้อง",
  vCapInt: "จำนวนคนต้องเป็นตัวเลขจำนวนเต็ม",
  vSelectBed: "กรุณาเลือกประเภทเตียง",
  vPriceDouble: "ราคาเริ่มต้นต้องเป็นตัวเลข (เช่น 1200 หรือ 1200.50)",
};

// ============================
// API + Debug
// ============================
const API_BASE = "http://163.44.196.172:8882/api";

/** ✅ อย่าบังคับ slash ท้าย (กัน 307 redirect) */
const apiUrl = (path) => {
  const clean = String(path || "").replace(/^\/+/, "");
  return `${API_BASE}/${clean}`;
};

const apiFetch = async (path, options = {}) => {
  const hasBody = options.body != null;

  const res = await fetch(apiUrl(path), {
    redirect: "follow",
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
    },
  });

  if (res.ok) return res;

  let detail = "";
  try {
    detail = await res.text();
  } catch {}

  throw new Error(
    `${options.method || "GET"} ${apiUrl(path)} -> ${res.status}${
      detail ? ` | ${detail.slice(0, 800)}` : ""
    }`,
  );
};

const apiFetchDebug = async (path, options = {}) => {
  const url = apiUrl(path);
  const method = options.method || "GET";

  let bodyPreview = options.body;
  try {
    if (typeof options.body === "string")
      bodyPreview = JSON.parse(options.body);
  } catch {}

  console.log("========== API DEBUG ==========");
  console.log("PATH:", path);
  console.log("URL :", url);
  console.log("METHOD:", method);
  console.log("BODY:", bodyPreview);
  console.log("===============================");

  const res = await apiFetch(path, options);

  let txt = "";
  try {
    txt = await res.clone().text();
  } catch {}

  console.log("---------- RESPONSE -----------");
  console.log("STATUS:", res.status);
  console.log("OK:", res.ok);
  console.log("TEXT:", txt);
  console.log("-------------------------------");

  return res;
};

// -------------------------
// INPUT GUARDS (ตาม DB)
// -------------------------
const onlyInt = (val) => String(val ?? "").replace(/[^\d]/g, "");
const onlyDouble = (val) => {
  const s = String(val ?? "").replace(/[^\d.]/g, "");
  const parts = s.split(".");
  if (parts.length <= 2) return s;
  return `${parts[0]}.${parts.slice(1).join("")}`;
};
const isIntStr = (v) => /^\d+$/.test(String(v ?? "").trim());
const isDoubleStr = (v) => /^\d+(\.\d+)?$/.test(String(v ?? "").trim());

const pickRoomId = (r) => r?.room_id ?? r?.id ?? r?.roomId;
const pickTypeId = (t) =>
  t?.room_type_id ?? t?.id ?? t?.type_id ?? t?.typeRoom_id ?? t?.typeRoomId;

export default function Setting() {
  // -------------------------
  // DATA
  // -------------------------
  const [rooms, setRooms] = useState([]);
  const [types, setTypes] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [loadingTypes, setLoadingTypes] = useState(false);

  // -------------------------
  // SEARCH / FILTER
  // -------------------------
  const [qRoom, setQRoom] = useState("");
  const [qType, setQType] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // -------------------------
  // TOAST
  // -------------------------
  const [toasts, setToasts] = useState([]);
  const pushToast = (type, title, detail = "", ttl = 2600) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((s) => [...s, { id, type, title, detail }]);
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), ttl);
  };

  // -------------------------
  // MODAL
  // -------------------------
  const [modal, setModal] = useState({
    open: false,
    kind: null, // room | type | confirm
    mode: null, // create | edit | deleteRoom | deleteType
    payload: null,
  });
  const [busy, setBusy] = useState(false);

  const closeModal = () => {
    if (busy) return;
    setModal({ open: false, kind: null, mode: null, payload: null });
  };

  // -------------------------
  // FORMS (ตาม DB)
  // -------------------------
  const [roomForm, setRoomForm] = useState({
    id: "",
    room_no: "",
    floor: "",
    room_type_id: "",
    status: 1,
    note: "",
  });

  const [typeForm, setTypeForm] = useState({
    id: "",
    type_name: "",
    capacity: "",
    bed_type: "",
    base_price: "",
  });

  // -------------------------
  // FETCH
  // -------------------------
  const fetchRooms = async () => {
    try {
      setLoadingRooms(true);
      const res = await apiFetch("getRoom", { method: "GET" });
      const data = await res.json();
      setRooms(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (e) {
      pushToast("error", TH.loadRoomsFail, e.message, 5000);
    } finally {
      setLoadingRooms(false);
    }
  };

  const fetchTypes = async () => {
    try {
      setLoadingTypes(true);
      const res = await apiFetch("getTypeRoom", { method: "GET" });
      const data = await res.json();
      setTypes(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (e) {
      pushToast("error", TH.loadTypesFail, e.message, 5000);
    } finally {
      setLoadingTypes(false);
    }
  };

  useEffect(() => {
    fetchRooms();
    fetchTypes();
  }, []);

  // -------------------------
  // VALIDATION (ไทย)
  // -------------------------
  const validateRoom = () => {
    if (!roomForm.room_no.trim()) return TH.vRoomNoReq;
    if (roomForm.room_no.trim().length > 10) return TH.vRoomNoLen;
    if (!isIntStr(roomForm.floor)) return TH.vFloorInt;
    if (!roomForm.room_type_id) return TH.vSelectType;
    if (!["0", "1"].includes(String(roomForm.status))) return TH.vStatus01;
    return null;
  };

  const validateType = () => {
    if (!typeForm.type_name.trim()) return TH.vTypeNameReq;
    if (!isIntStr(typeForm.capacity)) return TH.vCapInt;
    if (!typeForm.bed_type) return TH.vSelectBed;
    if (!isDoubleStr(typeForm.base_price)) return TH.vPriceDouble;
    return null;
  };

  // -------------------------
  // API CRUD (คง logic เดิมของคุณ)
  // -------------------------
  // ROOMS
  const apiCreateRoom = async (payload) => {
    const body = {
      room_no: String(payload.room_no ?? "").trim(),
      floor: Number(payload.floor),
      room_type_id: Number(payload.room_type_id),
      status: Number(payload.status),
      note: String(payload.note ?? "").trim(),
    };

    await apiFetch("addRoom/", {
      method: "POST",
      body: JSON.stringify(body),
    });
  };

  const apiUpdateRoom = async (id, payload) => {
    const body = {
      room_no: String(payload.room_no ?? "").trim(),
      floor: Number(payload.floor),
      room_type_id: Number(payload.room_type_id),
      status: Number(payload.status),
      note: String(payload.note ?? "").trim(),
    };

    await apiFetchDebug(`updateRoom/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  };

  const apiDeleteRoom = async (id) => {
    await apiFetchDebug(`deleteRoom/${id}`, { method: "DELETE" });
  };

  // TYPES
  const apiCreateType = async (payload) => {
    const body = {
      type_name: String(payload.type_name ?? "").trim(),
      capacity: Number(payload.capacity),
      bed_type: String(payload.bed_type ?? "").trim(),
      base_price: Number(payload.base_price),
    };

    await apiFetch("addRoomType/", {
      method: "POST",
      body: JSON.stringify(body),
    });
  };

  const apiUpdateType = async (id, payload) => {
    const body = {
      type_name: String(payload.type_name ?? "").trim(),
      capacity: Number(payload.capacity),
      bed_type: String(payload.bed_type ?? "").trim(),
      base_price: Number(String(payload.base_price ?? "").trim()),
    };

    await apiFetchDebug(`updateRoomType/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  };

  const apiDeleteType = async (id) => {
    await apiFetchDebug(`deleteRoomType/${id}`, { method: "DELETE" });
  };

  // -------------------------
  // FILTERS
  // -------------------------
  const typeOptions = useMemo(() => {
    const m = new Map();
    for (const t of types) {
      const id = pickTypeId(t);
      const name = t.type_name ?? t.name;
      if (id != null) m.set(String(id), String(name ?? ""));
    }
    return m;
  }, [types]);

  const filteredRooms = useMemo(() => {
    const key = qRoom.trim().toLowerCase();
    return rooms.filter((r) => {
      const roomNo = String(r.room_no ?? "").toLowerCase();
      const floor = String(r.floor ?? "").toLowerCase();
      const note = String(r.note ?? "").toLowerCase();
      const st = String(r.status ?? "");
      const matchText =
        !key ||
        roomNo.includes(key) ||
        floor.includes(key) ||
        note.includes(key) ||
        st.includes(key);

      const matchStatus = statusFilter === "all" || st === String(statusFilter);
      return matchText && matchStatus;
    });
  }, [rooms, qRoom, statusFilter]);

  const filteredTypes = useMemo(() => {
    const key = qType.trim().toLowerCase();
    return types.filter((t) => {
      const name = String(t.type_name ?? "").toLowerCase();
      const cap = String(t.capacity ?? "").toLowerCase();
      const bed = String(t.bed_type ?? "").toLowerCase();
      const price = String(t.base_price ?? "").toLowerCase();
      return (
        !key ||
        name.includes(key) ||
        cap.includes(key) ||
        bed.includes(key) ||
        price.includes(key)
      );
    });
  }, [types, qType]);

  // -------------------------
  // OPEN MODALS
  // -------------------------
  const openCreateRoom = () => {
    setRoomForm({
      id: "",
      room_no: "",
      floor: "",
      room_type_id: "",
      status: 1,
      note: "",
    });
    setModal({ open: true, kind: "room", mode: "create", payload: null });
  };

  const openEditRoom = (r) => {
    const id = pickRoomId(r);
    setRoomForm({
      id: String(id ?? ""),
      room_no: String(r.room_no ?? ""),
      floor: String(r.floor ?? ""),
      room_type_id: String(r.room_type_id ?? ""),
      status: Number(r.status ?? 1),
      note: String(r.note ?? ""),
    });
    setModal({
      open: true,
      kind: "room",
      mode: "edit",
      payload: { id: String(id ?? "") },
    });
  };

  const openDeleteRoom = (r) => {
    const id = pickRoomId(r);
    setModal({
      open: true,
      kind: "confirm",
      mode: "deleteRoom",
      payload: { id: String(id ?? ""), label: `ห้อง #${id}` },
    });
  };

  const openCreateType = () => {
    setTypeForm({
      id: "",
      type_name: "",
      capacity: "",
      bed_type: "",
      base_price: "",
    });
    setModal({ open: true, kind: "type", mode: "create", payload: null });
  };

  const openEditType = (t) => {
    const id = pickTypeId(t);
    setTypeForm({
      id: String(id ?? ""),
      type_name: String(t.type_name ?? ""),
      capacity: String(t.capacity ?? ""),
      bed_type: String(t.bed_type ?? ""),
      base_price: String(t.base_price ?? ""),
    });
    setModal({
      open: true,
      kind: "type",
      mode: "edit",
      payload: { id: String(id ?? "") },
    });
  };

  const openDeleteType = (t) => {
    const id = pickTypeId(t);
    setModal({
      open: true,
      kind: "confirm",
      mode: "deleteType",
      payload: { id: String(id ?? ""), label: `ประเภทห้อง #${id}` },
    });
  };

  // -------------------------
  // RUNNER + SUBMITS
  // -------------------------
  const run = async (action, okMsg) => {
    setBusy(true);
    pushToast("info", TH.processing, "", 900);
    try {
      await action();
      pushToast("success", okMsg);
    } catch (e) {
      pushToast("error", TH.failed, e.message || "", 5200);
      throw e;
    } finally {
      setBusy(false);
    }
  };

  const submitRoom = async (e) => {
    e.preventDefault();
    const err = validateRoom();
    if (err) return pushToast("error", TH.invalid, err, 3200);

    const id = String(modal?.payload?.id ?? "").trim();

    await run(
      async () => {
        if (modal.mode === "create") await apiCreateRoom(roomForm);
        else await apiUpdateRoom(id, roomForm);

        await fetchRooms();
        closeModal();
      },
      modal.mode === "create" ? TH.createdRoom : TH.updatedRoom,
    );
  };

  const submitType = async (e) => {
    e.preventDefault();
    const err = validateType();
    if (err) return pushToast("error", TH.invalid, err, 3200);

    const id = String(modal?.payload?.id ?? "").trim();

    await run(
      async () => {
        if (modal.mode === "create") await apiCreateType(typeForm);
        else await apiUpdateType(id, typeForm);

        await fetchTypes();
        closeModal();
      },
      modal.mode === "create" ? TH.createdType : TH.updatedType,
    );
  };

  const confirmDelete = async () => {
    const { mode, payload } = modal;
    await run(async () => {
      if (mode === "deleteRoom") {
        await apiDeleteRoom(payload.id);
        await fetchRooms();
      } else {
        await apiDeleteType(payload.id);
        await fetchTypes();
      }
      closeModal();
    }, TH.deleted);
  };

  // -------------------------
  // UI
  // -------------------------
  return (
    <>
      <Navbar />
      <Toast
        items={toasts}
        onRemove={(id) => setToasts((s) => s.filter((x) => x.id !== id))}
      />

      <div className="st-shell">
        <main className="st-page">
          <section className="st-topbar">
            <div className="st-topbar-left">
              <div className="st-title">
                <h2>{TH.pageTitle}</h2>
                <p>{TH.pageDesc}</p>
              </div>
            </div>

            <div className="st-topbar-right">
              <div className="st-search-row">
                <div className="st-field">
                  <label>{TH.searchRooms}</label>
                  <input
                    value={qRoom}
                    onChange={(e) => setQRoom(e.target.value)}
                    placeholder={TH.searchRoomsPh}
                  />
                </div>

                <div className="st-field">
                  <label>{TH.status}</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">{TH.statusAll}</option>
                    <option value="1">{TH.statusAvail}</option>
                    <option value="0">{TH.statusUnavail}</option>
                  </select>
                </div>

                <div className="st-field">
                  <label>{TH.searchTypes}</label>
                  <input
                    value={qType}
                    onChange={(e) => setQType(e.target.value)}
                    placeholder={TH.searchTypesPh}
                  />
                </div>

                <div className="st-actions">
                  <button
                    className="st-btn"
                    type="button"
                    onClick={() => {
                      fetchRooms();
                      fetchTypes();
                    }}
                  >
                    {TH.reload}
                  </button>
                  <button
                    className="st-btn ghost"
                    type="button"
                    onClick={() => {
                      setQRoom("");
                      setQType("");
                      setStatusFilter("all");
                    }}
                  >
                    {TH.clear}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="st-grid">
            {/* ROOMS */}
            <div className="st-card">
              <div className="st-card-head">
                <div>
                  <h3>{TH.rooms}</h3>
                  <span className="st-sub">
                    {loadingRooms
                      ? TH.loading
                      : `${filteredRooms.length} ${TH.items}`}
                  </span>
                </div>
                <button
                  className="st-btn primary"
                  type="button"
                  onClick={openCreateRoom}
                >
                  {TH.addRoom}
                </button>
              </div>

              <div className="st-table-wrap">
                <table className="st-table">
                  <thead>
                    <tr>
                      <th>{TH.colId}</th>
                      <th>{TH.colRoomNo}</th>
                      <th>{TH.colFloor}</th>
                      <th>{TH.colType}</th>
                      <th>{TH.colStatus}</th>
                      <th>{TH.colNote}</th>
                      <th className="st-col-actions">{TH.colActions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRooms.map((r, idx) => {
                      const id = pickRoomId(r) ?? idx;
                      const typeId = String(r.room_type_id ?? "");
                      return (
                        <tr key={String(id)}>
                          <td>{id}</td>
                          <td>{r.room_no ?? "-"}</td>
                          <td>{r.floor ?? "-"}</td>
                          <td>{typeOptions.get(typeId) || typeId || "-"}</td>
                          <td>
                            <span
                              className={`st-pill ${
                                Number(r.status) === 1
                                  ? "available"
                                  : "occupied"
                              }`}
                            >
                              {Number(r.status) === 1
                                ? TH.statusAvail
                                : TH.statusUnavail}
                            </span>
                          </td>
                          <td className="st-note">{r.note ?? "-"}</td>
                          <td className="st-actions-cell">
                            <button
                              className="st-mini"
                              type="button"
                              onClick={() => openEditRoom(r)}
                            >
                              {TH.edit}
                            </button>
                            <button
                              className="st-mini danger"
                              type="button"
                              onClick={() => openDeleteRoom(r)}
                            >
                              {TH.del}
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredRooms.length === 0 && (
                      <tr>
                        <td colSpan={7} className="st-empty">
                          {TH.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TYPES */}
            <div className="st-card">
              <div className="st-card-head">
                <div>
                  <h3>{TH.types}</h3>
                  <span className="st-sub">
                    {loadingTypes
                      ? TH.loading
                      : `${filteredTypes.length} ${TH.items}`}
                  </span>
                </div>
                <button
                  className="st-btn primary"
                  type="button"
                  onClick={openCreateType}
                >
                  {TH.addType}
                </button>
              </div>

              <div className="st-table-wrap">
                <table className="st-table">
                  <thead>
                    <tr>
                      <th>{TH.colId}</th>
                      <th>{TH.colTypeName}</th>
                      <th>{TH.colCapacity}</th>
                      <th>{TH.colBed}</th>
                      <th>{TH.colBasePrice}</th>
                      <th className="st-col-actions">{TH.colActions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTypes.map((t, idx) => {
                      const id = pickTypeId(t) ?? idx;
                      return (
                        <tr key={String(id)}>
                          <td>{id}</td>
                          <td>{t.type_name ?? "-"}</td>
                          <td>{t.capacity ?? "-"}</td>
                          <td>{t.bed_type ?? "-"}</td>
                          <td>{t.base_price ?? "-"}</td>
                          <td className="st-actions-cell">
                            <button
                              className="st-mini"
                              type="button"
                              onClick={() => openEditType(t)}
                            >
                              {TH.edit}
                            </button>
                            <button
                              className="st-mini danger"
                              type="button"
                              onClick={() => openDeleteType(t)}
                            >
                              {TH.del}
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredTypes.length === 0 && (
                      <tr>
                        <td colSpan={6} className="st-empty">
                          {TH.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* ================= MODALS ================= */}

      {/* ROOM MODAL */}
      <Modal
        open={modal.open && modal.kind === "room"}
        title={
          modal.mode === "create"
            ? TH.createRoomTitle
            : TH.editRoomTitle(modal?.payload?.id)
        }
        onClose={closeModal}
        busy={busy}
        footer={null}
      >
        <form className="md-form" onSubmit={submitRoom}>
          <div className="md-grid">
            <div className="md-field">
              <label>{TH.roomNoLabel}</label>
              <input
                value={roomForm.room_no}
                maxLength={10}
                onChange={(e) =>
                  setRoomForm((s) => ({ ...s, room_no: e.target.value }))
                }
                required
              />
            </div>

            <div className="md-field">
              <label>{TH.floorLabel}</label>
              <input
                value={roomForm.floor}
                inputMode="numeric"
                pattern="[0-9]*"
                onChange={(e) =>
                  setRoomForm((s) => ({ ...s, floor: onlyInt(e.target.value) }))
                }
                required
              />
            </div>

            <div className="md-field">
              <label>{TH.roomTypeLabel}</label>
              <select
                value={roomForm.room_type_id}
                onChange={(e) =>
                  setRoomForm((s) => ({ ...s, room_type_id: e.target.value }))
                }
                required
              >
                <option value="">{TH.selectType}</option>
                {types.map((t, i) => {
                  const id = pickTypeId(t) ?? i;
                  const name = t.type_name ?? `ประเภท ${id}`;
                  return (
                    <option key={String(id)} value={String(id)}>
                      {name} ({id})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="md-field">
              <label>{TH.statusLabel}</label>
              <select
                value={String(roomForm.status)}
                onChange={(e) =>
                  setRoomForm((s) => ({ ...s, status: Number(e.target.value) }))
                }
              >
                <option value="1">{TH.statusAvail}</option>
                <option value="0">{TH.statusUnavail}</option>
              </select>
            </div>

            <div className="md-field md-span">
              <label>{TH.noteLabel}</label>
              <input
                value={roomForm.note}
                onChange={(e) =>
                  setRoomForm((s) => ({ ...s, note: e.target.value }))
                }
                placeholder={TH.notePh}
              />
            </div>
          </div>

          <button className="md-btn primary" type="submit" disabled={busy}>
            {busy ? <span className="md-spin" /> : null}
            {modal.mode === "create" ? TH.btnCreateRoom : TH.btnUpdateRoom}
          </button>
        </form>
      </Modal>

      {/* TYPE MODAL */}
      <Modal
        open={modal.open && modal.kind === "type"}
        title={
          modal.mode === "create"
            ? TH.createTypeTitle
            : TH.editTypeTitle(modal?.payload?.id)
        }
        onClose={closeModal}
        busy={busy}
        footer={null}
      >
        <form className="md-form" onSubmit={submitType}>
          <div className="md-grid md-grid-2">
            <div className="md-field">
              <label>{TH.typeNameLabel}</label>
              <input
                value={typeForm.type_name}
                onChange={(e) =>
                  setTypeForm((s) => ({ ...s, type_name: e.target.value }))
                }
                required
              />
            </div>

            <div className="md-field">
              <label>{TH.capacityLabel}</label>
              <input
                value={typeForm.capacity}
                inputMode="numeric"
                pattern="[0-9]*"
                onChange={(e) =>
                  setTypeForm((s) => ({
                    ...s,
                    capacity: onlyInt(e.target.value),
                  }))
                }
                required
              />
            </div>

            <div className="md-field">
              <label>{TH.bedTypeLabel}</label>
              <select
                value={typeForm.bed_type}
                onChange={(e) =>
                  setTypeForm((s) => ({ ...s, bed_type: e.target.value }))
                }
                required
              >
                <option value="">{TH.selectBed}</option>
                <option value="Queen">Queen</option>
                <option value="Twin">Twin</option>
                <option value="King">King</option>
              </select>
            </div>

            <div className="md-field">
              <label>{TH.basePriceLabel}</label>
              <input
                value={typeForm.base_price}
                inputMode="decimal"
                onChange={(e) =>
                  setTypeForm((s) => ({
                    ...s,
                    base_price: onlyDouble(e.target.value),
                  }))
                }
                placeholder={TH.basePricePh}
                required
              />
            </div>
          </div>

          <button className="md-btn primary" type="submit" disabled={busy}>
            {busy ? <span className="md-spin" /> : null}
            {modal.mode === "create" ? TH.btnCreateType : TH.btnUpdateType}
          </button>
        </form>
      </Modal>

      {/* CONFIRM MODAL */}
      <Modal
        open={modal.open && modal.kind === "confirm"}
        title={TH.confirmDeleteTitle}
        onClose={closeModal}
        busy={busy}
        footer={
          <div className="md-confirm">
            <button
              className="md-btn"
              type="button"
              onClick={closeModal}
              disabled={busy}
            >
              {TH.cancel}
            </button>
            <button
              className="md-btn danger"
              type="button"
              onClick={confirmDelete}
              disabled={busy}
            >
              {busy ? <span className="md-spin" /> : null}
              {TH.delete}
            </button>
          </div>
        }
      >
        <div className="md-text">
          {TH.deleteAsk(modal?.payload?.label)}
          <div className="md-subtext">{TH.deleteWarn}</div>
        </div>
      </Modal>
    </>
  );
}
