\# Level 3 - Full Stack Development Project



\## Task Management Application



\### 1. Project Overview

The Task Management Application is a full-stack web application developed using Python FastAPI, HTML, CSS, and JavaScript.



It allows users to create, view, update, delete, and manage tasks through a simple and user-friendly interface.



\### 2. Technologies Used

\- \*\*Backend:\*\* Python, FastAPI

\- \*\*Frontend:\*\* HTML5, CSS3, JavaScript

\- \*\*Database:\*\* SQLite

\- \*\*API Testing:\*\* Swagger UI

\- \*\*Server:\*\* Uvicorn



\### 3. Features

1\. Add new tasks.

2\. View all tasks.

3\. View individual tasks.

4\. Update task details.

5\. Mark tasks as completed or pending.

6\. Delete tasks.

7\. Validate empty task titles.

8\. Store tasks permanently using SQLite.

9\. Responsive and simple user interface.



\### 4. Project Structure



```text

Level3-Full-Stack-App/

│

├── frontend/

│   ├── index.html

│   ├── style.css

│   └── script.js

│

├── main.py

├── database.py

├── models.py

├── requirements.txt

├── README.md

├── .gitignore

└── tasks.db

```



Note: The local database and virtual environment are excluded from GitHub using `.gitignore`.



\### 5. API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | / | Welcome message |

| GET | /tasks | Get all tasks |

| GET | /tasks/{task\_id} | Get a specific task |

| POST | /tasks | Create a new task |

| PUT | /tasks/{task\_id} | Update a task |

| DELETE | /tasks/{task\_id} | Delete a task |



\### 6. Database

The application uses SQLite to store task information.



The tasks table contains:

\- id

\- title

\- description

\- completed



\### 7. Installation and Execution



\*\*Step 1:\*\* Clone the repository.



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

```



\*\*Step 2:\*\* Open the project folder.



```bash

cd Level3-Full-Stack-App

```



\*\*Step 3:\*\* Create a virtual environment.



```bash

python -m venv venv

```



\*\*Step 4:\*\* Activate the virtual environment on Windows.



```bash

venv\\Scripts\\activate

```



\*\*Step 5:\*\* Install the required packages.



```bash

python -m pip install -r requirements.txt

```



\*\*Step 6:\*\* Start the FastAPI server.



```bash

python -m uvicorn main:app --reload

```



\*\*Step 7:\*\* Open the API documentation.



```text

http://127.0.0.1:8000/docs

```



\*\*Step 8:\*\* Open `frontend/index.html` in a web browser to use the application.



\### 8. Testing

The application was tested using Swagger UI and the frontend interface.



Testing included:

\- Creating tasks.

\- Retrieving tasks.

\- Updating task details.

\- Deleting tasks.

\- Checking completed and pending status.

\- Testing empty-title validation.

\- Verifying database persistence.



\### 9. Validation and Error Handling

The application validates task titles and descriptions.



An empty or whitespace-only task title is rejected with HTTP status code 422.



If a task does not exist, the API returns HTTP status code 404.



\### 10. Conclusion

The Task Management Application demonstrates the integration of frontend development, backend API development, and database management.



This project helped in understanding REST APIs, FastAPI, SQLite, JavaScript fetch requests, CRUD operations, and full-stack application development.

