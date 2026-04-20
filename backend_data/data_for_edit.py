from fastapi import APIRouter, HTTPException
from database import get_connection
from pydantic import BaseModel

router = APIRouter(prefix="/dataEdit", tags=["Check-in"])


class CheckInUpdate(BaseModel):
    check_in_card_id: str
    check_in_card_type: str
    check_in_first_name: str
    check_in_last_name: str
    check_in_date: str
    check_in_type_room: str
    check_in_status: int
    duration: int
    room_number: str


@router.get("/{booking_id}")
def get_checkin_by_booking_id(booking_id: str):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            check_in_id,
            check_in_booking_id,
            check_in_card_id,
            check_in_card_type,
            check_in_first_name,
            check_in_last_name,
            check_in_date,
            check_in_type_room,
            check_in_status,
            duration,
            room_number
        FROM tb_check_in
        WHERE check_in_booking_id = %s
        ORDER BY check_in_date DESC
    """, (booking_id,))

    rows = cursor.fetchall()
    conn.close()

    return rows


# ✅ เพิ่มตรงนี้
@router.put("/{booking_id}")
def update_checkin_by_booking_id(
    booking_id: str,
    data: CheckInUpdate
):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE tb_check_in
        SET
            check_in_card_id = %s,
            check_in_card_type = %s,
            check_in_first_name = %s,
            check_in_last_name = %s,
            check_in_date = %s,
            check_in_type_room = %s,
            check_in_status = %s,
            duration = %s,
            room_number = %s
        WHERE check_in_booking_id = %s
    """, (
        data.check_in_card_id,
        data.check_in_card_type,
        data.check_in_first_name,
        data.check_in_last_name,
        data.check_in_date,
        data.check_in_type_room,
        data.check_in_status,
        data.duration,
        data.room_number,
        booking_id
    ))

    if cursor.rowcount == 0:
        conn.close()
        raise HTTPException(status_code=404, detail="Booking not found")

    conn.commit()
    conn.close()

    return {"message": "Update successful"}
