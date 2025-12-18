from datetime import datetime
from typing import List
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Task Board API")

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------
# Models
# ----------------------


class TaskCreate(BaseModel):
    title: str


class Task(BaseModel):
    id: str
    title: str
    completed: bool
    created_at: str


# ----------------------
# In-memory storage
# ----------------------

tasks: List[Task] = []

# ----------------------
# Routes
# ----------------------


@app.get("/api/tasks", response_model=List[Task])
def list_tasks():
    return tasks


@app.post("/api/tasks", response_model=Task)
def add_task(task: TaskCreate):
    new_task = Task(
        id=str(uuid4()),
        title=task.title.strip(),
        completed=False,
        created_at=datetime.utcnow().isoformat(),
    )
    tasks.append(new_task)
    return new_task


@app.patch("/api/tasks/{task_id}", response_model=Task)
def toggle_task(task_id: str):
    for task in tasks:
        if task.id == task_id:
            task.completed = not task.completed
            return task
    raise HTTPException(status_code=404, detail="Task not found")


@app.delete("/api/tasks/{task_id}")
def delete_task(task_id: str):
    global tasks
    tasks = [task for task in tasks if task.id != task_id]
    return {"status": "deleted"}
