from fastapi import APIRouter
from database import get_connection
# ---------------------this code for table------------------- # 
router = APIRouter(
    prefix="/checkin",
    tags=["Check-in"]
)

@router.get("/")
def get_all_checkin():
    conn = get_connection()
    cursor = conn.cursor()  # 👈 cursor คืน dict อยู่แล้ว

    cursor.execute("""
        SELECT
            check_in_booking_id,
            check_in_first_name,
            check_in_last_name,
            check_in_date,
            room_number,
            check_in_status
        FROM tb_check_in
        ORDER BY ABS(DATEDIFF(check_in_date, CURDATE())) ASC
    """)

    rows = cursor.fetchall()
    conn.close()

    not_checked_in = []
    checked_in = []

    for r in rows:
        r["check_in_status"] = int(r["check_in_status"])

        if r["check_in_status"] == 0:
            not_checked_in.append(r)
        elif r["check_in_status"] == 1:
            checked_in.append(r)

    return {
        "not_checked_in": not_checked_in,
        "checked_in": checked_in
    }
