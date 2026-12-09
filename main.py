
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from database import get_connection, create_table
from models import TaskCreate, TaskUpdate

app = FastAPI(title="Task Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

create_table()


@app.get("/")
def home():
    return {
        "message": "Task Management API is running successfully!"
    }


@app.get("/tasks")
def get_tasks():
    connection = get_connection()

    tasks = connection.execute(
        "SELECT * FROM tasks"
    ).fetchall()

    connection.close()

    return [
        {
            "id": task["id"],
            "title": task["title"],
            "description": task["description"],
            "completed": bool(task["completed"])
        }
        for task in tasks
    ]


@app.get("/tasks/{task_id}")
def get_task(task_id: int):
    connection = get_connection()

    task = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    connection.close()

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return {
        "id": task["id"],
        "title": task["title"],
        "description": task["description"],
        "completed": bool(task["completed"])
    }


@app.post("/tasks")
def create_task(task: TaskCreate):

    # Validate title before storing data
    if not task.title.strip():
        raise HTTPException(
            status_code=422,
            detail="Title cannot be empty"
        )

    connection = get_connection()

    cursor = connection.execute(
        "INSERT INTO tasks (title, description) VALUES (?, ?)",
        (task.title.strip(), task.description.strip())
    )

    connection.commit()

    task_id = cursor.lastrowid

    saved_task = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    connection.close()

    return {
        "id": saved_task["id"],
        "title": saved_task["title"],
        "description": saved_task["description"],
        "completed": bool(saved_task["completed"])
    }


@app.put("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):

    if not task.title.strip():
        raise HTTPException(
            status_code=422,
            detail="Title cannot be empty"
        )

    connection = get_connection()

    existing_task = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    if existing_task is None:
        connection.close()

        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    connection.execute(
        """UPDATE tasks
        SET title = ?, description = ?, completed = ?
        WHERE id = ?""",
        (
            task.title.strip(),
            task.description.strip(),
            int(task.completed),
            task_id
        )
    )

    connection.commit()

    updated_task = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    connection.close()

    return {
        "id": updated_task["id"],
        "title": updated_task["title"],
        "description": updated_task["description"],
        "completed": bool(updated_task["completed"])
    }


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):

    connection = get_connection()

    existing_task = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    if existing_task is None:
        connection.close()

        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    connection.execute(
        "DELETE FROM tasks WHERE id = ?",
        (task_id,)
    )

    connection.commit()
    connection.close()

    return {
        "message": "Task deleted successfully"
    }
