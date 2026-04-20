import "../style/edit.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useEffect } from "react";
import { logout } from "../utils/auth";
import { isTokenExpired } from "../utils/checkToken";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function FormInfo() {
  const [checkInDate, setCheckInDate] = useState(null);
  const [Fname, setFname] = useState("");
  const [Lname, setLname] = useState("");
  const [BookingID, setBookingID] = useState("");
  const [CardID, setCardID] = useState("");
  const [CardType, setCardType] = useState("");
  const [roomType, setRoomType] = useState("");
  const [duration, setDuration] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { bookingId } = useParams();

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://163.44.196.172:8882/api/dataEdit/${bookingId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!res.ok) throw new Error("Fetch booking failed");

        const data = await res.json();

        if (!data || data.length === 0) {
          alert("ไม่พบข้อมูล booking");
          navigate("/listedit");
          return;
        }

        const b = data[0]; // เพราะได้ array

        // 🔥 set ค่าเข้า form
        setFname(b.check_in_first_name || "");
        setLname(b.check_in_last_name || "");
        setBookingID(b.check_in_booking_id || "");
        setCardID(b.check_in_card_id || "");
        setCardType(b.check_in_card_type || "");
        setRoomType(b.check_in_type_room || "");
        setDuration(b.duration?.toString() || "");
        setRoomNumber(b.room_number || "");

        if (b.check_in_date) {
          setCheckInDate(new Date(b.check_in_date));
        }
      } catch (err) {
        console.error(err);
        alert("โหลดข้อมูลไม่สำเร็จ");
      }
    };

    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId, navigate]);

  /* =========================
     AUTO CHECK TOKEN
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || isTokenExpired(token)) {
      logout();
    }
  }, []);

  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const handleSubmit = async () => {
    const newErrors = {};

    if (!Fname.trim()) newErrors.Fname = true;
    if (!Lname.trim()) newErrors.Lname = true;
    if (!BookingID.trim()) newErrors.BookingID = true;
    if (!CardID.trim()) newErrors.CardID = true;
    if (!CardType) newErrors.CardType = true;
    if (!checkInDate) newErrors.checkInDate = true;
    if (!roomType) newErrors.roomType = true;
    if (!duration.trim()) newErrors.duration = true;
    if (!roomNumber.trim()) newErrors.roomNumber = true;

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      check_in_booking_id: BookingID,
      check_in_card_id: CardID,
      check_in_card_type: CardType,
      check_in_first_name: Fname,
      check_in_last_name: Lname,
      check_in_date: formatDate(checkInDate),
      check_in_type_room: roomType,
      check_in_status: 0,
      duration: duration,
      room_number: roomNumber,
    };

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://163.44.196.172:8882/api/dataEdit/${bookingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.status === 401) {
        alert("Session หมดอายุ กรุณา login ใหม่");
        logout();
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        alert(
          "เกิดข้อผิดพลาด: " + (errorData.detail || "ไม่สามารถ check-in ได้"),
        );
        return;
      }

      alert("Update สำเร็จ 🎉");

      setFname("");
      setLname("");
      setBookingID("");
      setCardID("");
      setCardType("");
      setCheckInDate(null);
      setRoomType("");
      setDuration("");
      setRoomNumber("");
      setErrors({});
    } catch (err) {
      console.error("❌ Network Error:", err);
      alert("ไม่สามารถเชื่อมต่อกับ server ได้");
    }
  };

  function handleBack() {
    navigate("/listedit");
  }

  return (
    <div className="form-size">
      <div className="box-form">
        {/* LOGOUT */}
        <button className="logout-btn" onClick={handleBack}>
          Back
        </button>

        {/* LEFT */}
        <div className="left-form">
          <form className="form">
            <p className="title">Edit Guest Information</p>

            <div className="flex">
              <label>
                <input
                  className={`input ${errors.Fname ? "error" : ""}`}
                  value={Fname}
                  onChange={(e) => {
                    setFname(e.target.value);
                    setErrors({ ...errors, Fname: false });
                  }}
                />
                <span>Firstname</span>
              </label>

              <label>
                <input
                  className={`input ${errors.Lname ? "error" : ""}`}
                  value={Lname}
                  onChange={(e) => {
                    setLname(e.target.value);
                    setErrors({ ...errors, Lname: false });
                  }}
                />
                <span>Lastname</span>
              </label>
            </div>

            <label>
              <input
                className={`input ${errors.BookingID ? "error" : ""}`}
                value={BookingID}
                onChange={(e) => {
                  setBookingID(e.target.value);
                  setErrors({ ...errors, BookingID: false });
                }}
              />
              <span>Booking ID</span>
            </label>

            <label>
              <input
                className={`input ${errors.CardID ? "error" : ""}`}
                value={CardID}
                onChange={(e) => {
                  setCardID(e.target.value);
                  setErrors({ ...errors, CardID: false });
                }}
              />
              <span>Card ID</span>
            </label>

            <label className="select-field">
              <div
                className={`dropdown-control input ${errors.CardType ? "error" : ""}`}
                onClick={() => setCardType(CardType === "OPEN" ? "" : "OPEN")}
              >
                <span className="dropdown-value">
                  {CardType && CardType !== "OPEN" ? CardType : ""}
                </span>
                <i className={`arrow ${CardType === "OPEN" ? "up" : ""}`} />
              </div>
              <span>Card Type</span>

              {CardType === "OPEN" && (
                <div className="dropdown-menu">
                  {["บัตรประชาชน", "พาสปอร์ต"].map((item) => (
                    <div
                      key={item}
                      className="dropdown-item"
                      onClick={() => {
                        setCardType(item);
                        setErrors({ ...errors, CardType: false });
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </label>
          </form>
        </div>

        {/* RIGHT */}
        <div className="right-form">
          <form className="form">
            <p className="title small">Edit Room Information</p>
            <label className="field">
              <span className="label-float">Date Check-in</span>
              <div className="date-picker-wrapper">
                <DatePicker
                  selected={checkInDate}
                  onChange={(date) => {
                    setCheckInDate(date);
                    setErrors({ ...errors, checkInDate: false });
                  }}
                  minDate={new Date()}
                  dateFormat="yyyy/MM/dd"
                  className={`input ${errors.checkInDate ? "error" : ""}`}
                />
                <i className="calendar-arrow" />
              </div>
            </label>

            <label className="select-field">
              <div
                className={`dropdown-control input ${errors.roomType ? "error" : ""}`}
                onClick={() => setRoomType(roomType === "OPEN" ? "" : "OPEN")}
              >
                <span className="dropdown-value">
                  {roomType && roomType !== "OPEN" ? roomType : ""}
                </span>
                <i className={`arrow ${roomType === "OPEN" ? "up" : ""}`} />
              </div>
              <span>Room Type</span>

              {roomType === "OPEN" && (
                <div className="dropdown-menu">
                  {["Standard", "Deluxe", "Family"].map((item) => (
                    <div
                      key={item}
                      className="dropdown-item"
                      onClick={() => {
                        setRoomType(item);
                        setErrors({ ...errors, roomType: false });
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </label>

            <label>
              <input
                className={`input ${errors.duration ? "error" : ""}`}
                value={duration}
                onChange={(e) => {
                  setDuration(e.target.value);
                  setErrors({ ...errors, duration: false });
                }}
              />
              <span>Duration (Days)</span>
            </label>
            <label>
              <input
                className={`input ${errors.roomNumber ? "error" : ""}`}
                value={roomNumber}
                onChange={(e) => {
                  setRoomNumber(e.target.value);
                  setErrors({ ...errors, roomNumber: false });
                }}
              />
              <span>Room Number</span>
            </label>
          </form>
        </div>

        <div className="submit-wrapper">
          <button className="submit" onClick={handleSubmit}>
            Confirm Edit
          </button>
        </div>
      </div>
    </div>
  );
}

export default FormInfo;
