from fastapi import FastAPI
from src.api.tasks import router as tasks_router
import os

app = FastAPI(title="Todo AI Chatbot Backend", version="1.0.0")

# Include API routers
app.include_router(tasks_router)

@app.get("/")
def read_root():
    return {"message": "Todo AI Chatbot Backend is running!"}


@app.get("/health")
def health_check():
    from datetime import datetime
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)