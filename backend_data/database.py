# database.py
import pymysql

def get_connection():
    return pymysql.connect(
        host="localhost",
        user="hotelsql",
        password="hotelsql@DonAusDev01",          # เปลี่ยนตามเครื่องคุณ
        database="db_hotel",      # ชื่อฐานข้อมูล
        cursorclass=pymysql.cursors.DictCursor,
        autocommit=True
    )
