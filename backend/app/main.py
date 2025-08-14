from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .models import Base, engine, Todo
from datetime import datetime
from pydantic import BaseModel


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

def get_db():
    db = Session(bind=engine)
    try:
        yield db
    finally:
        db.close()

@app.get("/todos")
def get_todos(db: Session = Depends(get_db)):
    todos = db.query(Todo).all()
    return todos

@app.get("/")
def read_root():
    return {"message": "Hello, World!"}

@app.post("/todos")
def create_todo(id: int ,
                content: str, 
                is_completed: bool, 
                created_at: datetime,
                updated_at: datetime,
                db: Session = Depends(get_db)):
    return {"message": "Todo created!"}

