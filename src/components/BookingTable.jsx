import "../style/BookingTableLight.css";

export default function BookingTable({ bookings = [], theme = "light" }) {
  const hasCheckedIn = bookings.some((item) => Number(item.check_in_status) === 1);

  return (
    <section className="bt-wrap bt-light">
      <div className="bt-header">
        <table>
          <thead className={hasCheckedIn ? "bt-thead bt-success" : "bt-thead bt-danger"}>
            <tr>
              <th>Booking ID</th>
              <th>ชื่อ</th>
              <th>นามสกุล</th>
              <th>วันที่เช็คอิน</th>
              <th>เลขห้อง</th>
            </tr>
          </thead>
        </table>
      </div>

      <div className="bt-body">
        <table>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="5" className="bt-empty">ไม่มีข้อมูล</td>
              </tr>
            ) : (
              bookings.map((item) => (
                <tr
                  key={item.check_in_booking_id ?? item.id ?? `${item.room_number}-${item.check_in_date}`}
                  className={Number(item.check_in_status) === 1 ? "bt-row bt-row-success" : "bt-row bt-row-danger"}
                >
                  <td title={item.check_in_booking_id}>{item.check_in_booking_id}</td>
                  <td title={item.check_in_first_name}>{item.check_in_first_name}</td>
                  <td title={item.check_in_last_name}>{item.check_in_last_name}</td>
                  <td title={item.check_in_date}>{item.check_in_date}</td>
                  <td title={String(item.room_number)}>{item.room_number}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
