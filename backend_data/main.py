from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api_check_in import router as checkin_router   # 👈 GET
from add_check_in import router as addcheckin_router # 👈 Add data
from api_login import router as login_router         # 👈 LOGIN
from get_summary_check_in import router as summary_router # 👈 SUMMARY
from get_edit_data import router as info_edit_router # 👈 list_customer
from data_for_edit import router as data_for_edit #👈 Old data 

app = FastAPI(
    title="Hotel Check-in API",
    description="Backend system for hotel check-in",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ include BOTH routers
app.include_router(checkin_router, prefix="/api")
app.include_router(addcheckin_router, prefix="/api")
app.include_router(login_router, prefix="/api")
app.include_router(summary_router, prefix="/api")
app.include_router(info_edit_router, prefix="/api")
app.include_router(data_for_edit,prefix="/api")


@app.get("/")
def root():
    return {
        "status": "OK",
        "message": "Hotel Check-in API is running 🚀"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8882,
        reload=True
    )
