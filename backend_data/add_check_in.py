from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from database import get_connection
from datetime import date

router = APIRouter(
    prefix="/addcheckin",
    tags=["Check-in"]
)

class CheckInCreate(BaseModel):
    check_in_booking_id: str
    check_in_card_id: str
    check_in_card_type: str
    check_in_first_name: str
    check_in_last_name: str
    check_in_date: date
    check_in_type_room: str
    check_in_status: int
    duration: int
    room_number: str

def map_type_room(room_type: str) -> str:
    room_map = {
        "Standard": "1001",
        "Deluxe": "1002",
        "Family": "1003"
    }

    if room_type not in room_map:
        raise ValueError("Invalid room type")

    return room_map[room_type]
 


@router.post("/")
def post_check_in(data: CheckInCreate):
    try:
        conn = get_connection()
        cursor = conn.cursor()

        mapped_room = map_type_room(data.check_in_type_room)

        sql = """
            INSERT INTO tb_check_in (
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
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """

        cursor.execute(sql, (
            data.check_in_booking_id,
            data.check_in_card_id,
            data.check_in_card_type,
            data.check_in_first_name,
            data.check_in_last_name,
            data.check_in_date,
            mapped_room,
            data.check_in_status,
            data.duration,
            data.room_number
        ))

        conn.commit()
        conn.close()

        return {"status": "success"}
    
    except Exception as e:
        
        raise HTTPException(status_code=500, detail=str(e))
