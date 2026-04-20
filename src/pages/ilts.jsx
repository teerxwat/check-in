import "../style/list.css";
import { useNavigate } from "react-router-dom";
import { FileEdit } from "lucide-react";
import { useState, useEffect } from "react";
function List() {
  const navigate = useNavigate();
  const [dataInfo, setdataInfo] = useState([]);

  function handleBack() {
    navigate("/home");
  }

  const Data_list = async () => {
    try {
      const res = await fetch("http://163.44.196.172:8882/api/getEdit");
      if (!res.ok) {
        throw new Error("Fetch Error");
      }
      const data = await res.json();
      setdataInfo(data);
    } catch (err) {
      console.error("Data List Error", err);
    }
  };
  useEffect(() => {
    Data_list();
  }, []);

  function handleEdit(bookingId) {
    navigate(`/edit/${bookingId}`);
  }

  return (
    <div className="data-list">
      <div className="data-list-box">
        <div className="nav-bar">
          <label className="tag-list">Guest Information Edit</label>
          <button className="back-btn" onClick={handleBack}>
            back
          </button>
        </div>
        <div className="list-item-box">
          <div className="box-info-list">
            {dataInfo.map((item) => (
              <div key={item.booking_id} className="row">
                <div className="row-info">
                  <p className="booking-id">#{item.booking_id}</p>
                  <p className="name">{item.full_name}</p>
                  <p className="room">Room {item.room_number}</p>
                </div>

                <button className="edit-list">
                  <div className="icon-bg"onClick={() => handleEdit(item.booking_id)}>
                    <FileEdit
                      size={22}
                      strokeWidth={2.2}
                      color="#ffffff"
                      onClick={() => handleEdit(item.booking_id)}
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default List;
