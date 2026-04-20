from fastapi import APIRouter
from database import get_connection
import pymysql

router = APIRouter(
    prefix="/getEdit",
    tags=["Check-in"]
)

@router.get("/")
def get_edit():
    conn = get_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    cursor.execute("""
    SELECT
        check_in_booking_id,
        check_in_first_name,
        check_in_last_name,
        room_number
    FROM tb_check_in;
""")
    
    rows = cursor.fetchall()
    conn.close()

    data = []

    for row in rows:
        data.append({
            "booking_id": row["check_in_booking_id"],
            "full_name": f'{row["check_in_first_name"]} {row["check_in_last_name"]}',
            "room_number": row["room_number"]
        })

    return data

