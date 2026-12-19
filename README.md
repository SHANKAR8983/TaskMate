\# TaskMate – MERN Stack Task Management Application



TaskMate is a full-stack task management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js) as part of the Frigga Cloud Software Developer Intern Technical Assessment.



The application allows users to manage tasks through a web-based interface connected to a RESTful backend API.



\## Features



\- Create new tasks.

\- View and manage existing tasks.

\- Update task details.

\- Change task status.

\- Delete tasks.

\- Backend input validation.

\- REST API integration.

\- MongoDB database persistence.



\## Technology Stack



| Layer | Technology |

|---|---|

| Frontend | React.js, Vite |

| Backend | Node.js, Express.js |

| Database | MongoDB |

| API | REST API |

| Version Control | Git and GitHub |



\## Project Structure



```text

TaskMate/

├── client/

│   ├── public/

│   ├── src/

│   │   ├── assets/

│   │   ├── services/

│   │   │   └── api.js

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── main.jsx

│   └── package.json

│

├── server/

│   ├── config/

│   │   └── db.js

│   ├── controllers/

│   │   └── taskController.js

│   ├── models/

│   │   └── Task.js

│   ├── routes/

│   │   └── taskRoutes.js

│   ├── server.js

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB connection

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/SHANKAR8983/TaskMate.git

cd TaskMate

```



\### 2. Install backend dependencies



```bash

cd server

npm install

```



\### 3. Configure environment variables



Create a `.env` file inside the server directory.



Add the required configuration:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Use your own MongoDB connection string. Never commit your `.env` file.



\### 4. Start the backend



```bash

npm run dev

```



\### 5. Install frontend dependencies



Open another terminal:



```bash

cd TaskMate/client

npm install

```



\### 6. Start the frontend



```bash

npm run dev

```



Open the local URL displayed by Vite in your browser.



\## API Functionality



The backend provides REST API operations for task management:



| Method | Operation |

|---|---|

| POST | Create a task |

| GET | Retrieve tasks |

| PUT | Update task details |

| PATCH | Update task status |

| DELETE | Delete a task |



Refer to the backend routes for the exact endpoint paths and request formats.



\## Testing



The application was tested for its major task management operations, including:



\- Task creation and retrieval.

\- Task detail updates.

\- Task status updates.

\- Task deletion.

\- Input validation.

\- API responses and error handling.

\- Frontend and backend integration.



\## Future Improvements



\- User authentication and authorization.

\- Task filtering and searching.

\- Due-date reminders.

\- Improved dashboard analytics.



\## Repository



GitHub: https://github.com/SHANKAR8983/TaskMate



\---



\*\*Developed by:\*\* Shankar Chavan



\*\*Purpose:\*\* Frigga Cloud – Software Developer Intern Technical Assessment



## AI Development Tool – Code0

Code0 VS Code Extension was used during the development of TaskMate
for code understanding, React component development, API implementation,
MongoDB integration, debugging, refactoring and testing.

Detailed documentation of five major development activities,
including independent verification and outcomes, is available here:

[Code0 Development Experience](./CODE0_USAGE.md)




## 📸 Application Screenshots

### 1. Main Dashboard
![TaskMate Dashboard](client/src/screenshots/dashboard.png)

### 2. Create Task
![Create Task](client/src/screenshots/Create%20Task.png)

### 3. Task Listing
![Task Listing](client/src/screenshots/Task%20Listing.png)

### 4. Update Task
![Update Task](client/src/screenshots/update-task.png)






