from fastapi import APIRouter
from database import get_connection
from datetime import datetime
import pymysql
#------------------- This code for chart------------------------#
router = APIRouter(
    prefix="/getSummary",
    tags=["Check-in"]
)

@router.get("/")
def get_summary_checkin():
    conn = get_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    cursor.execute("""
        SELECT
            check_in_date AS date,
            COUNT(*) AS total_checkins
        FROM tb_check_in
        WHERE check_in_status = 1
          AND check_in_date BETWEEN
              (
                SELECT DATE_SUB(MAX(check_in_date), INTERVAL 6 DAY)
                FROM tb_check_in
                WHERE check_in_status = 1
              )
              AND
              (
                SELECT MAX(check_in_date)
                FROM tb_check_in
                WHERE check_in_status = 1
              )
        GROUP BY check_in_date
        ORDER BY check_in_date ASC;
    """)

    rows = cursor.fetchall()
    conn.close()

    result = []

    for r in rows:
        day_name = datetime.strptime(
            str(r["date"]), "%Y-%m-%d"
        ).strftime("%a")

        result.append({
            "day": day_name,
            "bookings": r["total_checkins"]
        })

    return result
