# MCQ Management System

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js) application** for managing multiple-choice questions (MCQs), creating examinations, conducting online assessments, and tracking participant performance through automated evaluation and ranking.

The platform provides three distinct user roles — **Admin, Setter, and Participant** — each with dedicated functionality and access permissions.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [User Roles and Permissions](#user-roles-and-permissions)
- [Application Screenshots](#application-screenshots)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [Core Functionalities](#core-functionalities)
- [REST API Reference](#rest-api-reference)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Database Seeding](#database-seeding)
- [Application Workflow](#application-workflow)
- [Security and Access Control](#security-and-access-control)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

The MCQ Management System is designed to simplify the creation, management, and execution of online examinations.

It provides a centralized question bank where administrators can organize questions by subject, topic, and difficulty level. Setters can create examinations using either manually selected questions or automatically generated question sets based on predefined criteria.

Participants can take assigned examinations, create personal practice examinations, submit their answers, and review their performance.

The system automatically evaluates submitted answers and generates examination results and participant rankings.

### Main Objectives

- Provide centralized MCQ management.
- Support multiple user roles with different permissions.
- Allow flexible examination creation.
- Support both manual and dynamic question selection.
- Automate examination evaluation.
- Provide participant performance tracking.
- Generate examination rankings.

---

## Key Features

### 1. Authentication and User Management

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Protected frontend routes.
- Separate dashboards based on user roles.

### 2. Question Bank Management

- Create, update, view, and delete MCQs.
- Organize questions by subject.
- Categorize questions by topic.
- Assign difficulty levels:
  - Basic
  - Intermediate
  - Advanced
- Support multiple answer options.
- Store the correct answer for automatic evaluation.
- Filter questions using subject, topic, and difficulty.

### 3. Examination Management

Two examination creation methods are supported.

**Manual Examination Creation**

- Set an examination title.
- Select questions individually from the question bank.
- Configure examination start date and time.
- Set examination duration.
- Create examinations using selected questions.

**Dynamic Examination Creation**

- Select questions automatically based on predefined criteria.
- Filter by subject.
- Filter by topic.
- Select difficulty level.
- Specify the number of questions.
- Randomly select questions using MongoDB aggregation.

### 4. Participant Management

- Add participants to examinations using their user IDs.
- Maintain an allowed-participant list.
- Restrict examination access to authorized participants.
- View existing allowed participants.

### 5. Online Examination

- View available examinations.
- Access examinations according to their scheduled start time.
- Display examination questions and answer options.
- Hide correct answers from participants.
- Display examination start and end times.
- Submit answers for automatic evaluation.
- Prevent duplicate examination attempts.

### 6. Self-Practice Examination

Participants can create their own practice examinations.

- Create dynamic examinations.
- Select subject and topic.
- Choose the number of questions.
- Automatically enforce the Basic difficulty level.
- Practice using questions from the existing question bank.

### 7. Automatic Evaluation

- Evaluate submitted answers on the backend.
- Compare selected answers against stored correct answers.
- Calculate examination scores automatically.
- Store participant attempts.
- Record submission timestamps.

### 8. Results and Ranking

- View examination results.
- Display participant names and email addresses.
- Display obtained scores.
- Generate rankings based on examination scores.
- Show submission timestamps.
- View personal examination history.

---

## User Roles and Permissions

The system has three primary user roles.

### Admin

The Admin manages the centralized question bank.

**Responsibilities:**

- Create MCQs.
- Update existing questions.
- Delete questions.
- View all questions.
- Manage subjects and topics through question categorization.
- Filter questions by subject, topic, and difficulty.

### Setter

The Setter is responsible for organizing and conducting examinations.

**Responsibilities:**

- Create manual examinations.
- Create dynamic examinations.
- Configure examination schedules.
- Set examination duration.
- Manage allowed participants.
- View examinations created by the Setter.
- View examination results and rankings.

### Participant

The Participant takes examinations and monitors personal performance.

**Responsibilities:**

- View available examinations.
- Take assigned examinations.
- Submit answers.
- View examination results.
- View previous attempts.
- Create personal practice examinations.
- Practice with Basic-level questions.

---

## Application Screenshots

Screenshots will be added here to demonstrate the application's interface and major functionalities.

> Add the following screenshots inside `docs/screenshots/`.

### 1. Authentication

| Screenshot | Description |
|---|---|
|<img src="./screenshots/login.png" alt="Login Page" width="400"/> | Login page |
| <img src="./screenshots/register.png" alt="Register Page" width="400"/> | User registration page |

### 2. Admin Dashboard

| Screenshot | Description |
|---|---|
| <img src="./screenshots/admin-dashboard.png" alt="Admin Dashboard" width="400"/> | Admin dashboard |
| <img src="./screenshots/quiz-management.png" alt="Quiz Management" width="400"/> | Question bank management |
| <img src="./screenshots/create-quiz.png" alt="Create Quiz" width="400"/>| Create a new MCQ |
| <img src="./screenshots/edit-quiz.png" alt="Edit Quiz" width="400"/>| Update an existing MCQ |
| <img src="./screenshots/quiz-filters.png" alt="Quiz Filters" width="400"/>| Filter questions by subject, topic, and difficulty |

### 3. Setter Dashboard

| Screenshot | Description |
|---|---|
| <img src="./screenshots/setter-dashboard.png" alt="Setter Dashboard" width="400"/>| Setter examination dashboard |
| <img src="./screenshots/create-exam.png" alt="Create exam" width="400"/>| Examination creation page |
| <img src="./screenshots/manual-exam.png" alt="Manual exam" width="400"/>| Manual question selection |
| <img src="./screenshots/dynamic-exam.png" alt="Dynamic Exam" width="400"/>| Dynamic question selection |
| <img src="./screenshots/manage-participants.png" alt="Manage Participants" width="400"/>| Participant management |
| <img src="./screenshots/exam-results.png" alt="Exam result" width="400"/>| Examination results and rankings |

### 4. Participant Dashboard

| Screenshot | Description |
|---|---|
| <img src="./screenshots/participant-dashboard.png" alt="Setter Dashboard" width="400"/>| Available examinations |
| <img src="./screenshots/take-exam.png" alt="Setter Dashboard" width="400"/>| Examination interface |
| <img src="./screenshots/exam-timer.png" alt="Setter Dashboard" width="400"/>| Examination timer |
| <img src="./screenshots/self-exam.png" alt="Setter Dashboard" width="400"/>| Personal practice examination creation |
| <img src="./screenshots/my-attempts.png" alt="Setter Dashboard" width="400"/>| Previous examination attempts |
| <img src="./screenshots/participant-result.png" alt="Setter Dashboard" width="400"/>| Examination result page |

### 5. System Architecture

| Image | Description |
|---|---|
| <img src="./screenshots/system-architecture.png" alt="System Architecture" width="400"/>| Overall frontend, backend, and database architecture |
| <img src="./screenshots/database-er-diagram.png" alt="Database ER Design" width="400"/>| Database entities and relationships |
| <img src="./screenshots/application-workflow.png" alt="Application work flow" width="400"/>| Complete application workflow |

---

## Technology Stack

### Frontend

- **React.js** – Component-based user interface.
- **React Router DOM** – Client-side routing.
- **Context API** – Authentication and global state management.
- **JavaScript (ES6+)** – Application logic.
- **CSS3** – Responsive user interface and styling.
- **Fetch API** – Communication with the backend REST API.

### Backend

- **Node.js** – JavaScript runtime.
- **Express.js** – REST API development.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JSON Web Token (JWT)** – Authentication.
- **bcryptjs** – Password hashing.
- **CORS** – Cross-origin resource sharing.
- **Swagger UI** – API documentation.

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB / MongoDB Atlas

---

## System Architecture

The application follows a client-server architecture with a layered backend structure.

### Architecture Overview

```text
                 CLIENT
                   |
                   |
            React.js Frontend
                   |
             React Router
                   |
             Context API
                   |
              Fetch API
                   |
                   v
             REST API SERVER
                   |
              Express.js
                   |
          Authentication Middleware
                   |
          Role Authorization Middleware
                   |
                 Routes
                   |
               Controllers
                   |
                Services
                   |
                 Models
                   |
                   v
                MongoDB
```

### Backend Architecture

The backend separates application responsibilities into different layers.

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Middleware | Authentication, authorization, and error handling |
| Controllers | Handle HTTP requests and responses |
| Services | Implement application business logic |
| Models | Define MongoDB schemas |
| Utils | Reusable utility functions |
| Config | Database and Swagger configuration |

This structure helps maintain separation of concerns and makes the backend easier to maintain and extend.

---

## Project Structure

```text
MCQ_Management_System/
│
├── backend/
│   └── src/
│       │
│       ├── app.js
│       │
│       ├── config/
│       │   ├── db.js
│       │   └── swagger.js
│       │
│       ├── controllers/
│       │   ├── attemptController.js
│       │   ├── authController.js
│       │   ├── examController.js
│       │   └── quizController.js
│       │
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   └── roleMiddleware.js
│       │
│       ├── models/
│       │   ├── Attempt.js
│       │   ├── Exam.js
│       │   ├── Quiz.js
│       │   └── User.js
│       │
│       ├── routes/
│       │   ├── attemptRoutes.js
│       │   ├── authRoutes.js
│       │   ├── examRoutes.js
│       │   └── quizRoutes.js
│       │
│       ├── services/
│       │   ├── attemptService.js
│       │   ├── authService.js
│       │   ├── examService.js
│       │   ├── filterService.js
│       │   └── quizService.js
│       │
│       ├── utils/
│       │   ├── jwtHelper.js
│       │   ├── passwordHelper.js
│       │   └── randomSelector.js
│       │
│       └── seed.js
│
├── frontend/
│   └── src/
│       │
│       ├── api/
│       │   └── index.js
│       │
│       ├── components/
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── ToastContext.jsx
│       │
│       ├── hooks/
│       │   └── useFetch.js
│       │
│       ├── pages/
│       │   ├── admin/
│       │   │   └── Quizzes.jsx
│       │   │
│       │   ├── participant/
│       │   │   ├── AvailableExams.jsx
│       │   │   ├── ExamResult.jsx
│       │   │   ├── MyAttempts.jsx
│       │   │   ├── SelfExam.jsx
│       │   │   └── TakeExam.jsx
│       │   │
│       │   ├── setter/
│       │   │   ├── CreateExam.jsx
│       │   │   ├── ExamResults.jsx
│       │   │   └── Exams.jsx
│       │   │
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       │
│       ├── styles/
│       ├── App.js
│       ├── App.css
│       ├── index.css
│       └── index.js
│
├── docs/
│   └── screenshots/
│
├── README.md
└── .gitignore
```

---

## Database Design

The application uses MongoDB with Mongoose schemas.

There are four primary collections.

### 1. User Collection

Stores registered user information.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique user identifier |
| `name` | String | User's full name |
| `email` | String | Unique email address |
| `passwordHash` | String | Hashed password |
| `role` | String | admin, setter, or participant |

### 2. Quiz Collection

Stores individual multiple-choice questions.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique question identifier |
| `subjectName` | String | Subject name |
| `topicName` | String | Topic name |
| `questionText` | String | Question statement |
| `options` | Array | Available answer options |
| `correctAnswer` | String | Correct answer |
| `label` | String | basic, intermediate, or advanced |

An index is defined for:

```javascript
{
    subjectName: 1,
    topicName: 1,
    label: 1
}
```

### 3. Exam Collection

Stores examination configurations.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique examination identifier |
| `title` | String | Examination title |
| `createdBy` | ObjectId | Reference to User |
| `quizSelectionType` | String | manual or dynamic |
| `selectedQuizIds` | Array | References to Quiz |
| `dynamicCriteria` | Object | Dynamic question selection criteria |
| `startDateTime` | Date | Scheduled starting time |
| `durationMinutes` | Number | Examination duration |
| `allowedParticipants` | Array | References to User |
| `status` | String | Stored status field |

Dynamic criteria contain:

```javascript
{
    subject: String,
    topic: String,
    label: String,
    count: Number
}
```

The application also calculates the examination status from its start time and duration when returning examination information.

### 4. Attempt Collection

Stores participant examination submissions.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique attempt identifier |
| `user` | ObjectId | Reference to User |
| `exam` | ObjectId | Reference to Exam |
| `answers` | Array | Submitted answers |
| `score` | Number | Automatically calculated score |
| `submittedAt` | Date | Submission timestamp |

Answer structure:

```javascript
{
    quizId: ObjectId,
    selectedOption: String
}
```

A compound unique index is defined:

```javascript
{
    user: 1,
    exam: 1
}
```

This enforces one stored attempt per participant per examination.

### Database Relationship Overview

```text
                USER
                  |
          +-------+-------+
          |               |
          v               v
         EXAM           ATTEMPT
          |               |
          |               |
          v               v
         QUIZ <--------- USER
```

More specifically:

- One user can create multiple examinations.
- One examination can contain multiple questions.
- One participant can submit multiple examination attempts.
- Each attempt belongs to one participant and one examination.
- Each examination can have multiple allowed participants.

**Database ER Diagram:** Add `database-er-diagram.png` here.

---

## Core Functionalities

### 1. Dynamic Question Selection

The system uses MongoDB aggregation to select questions randomly.

The selection process:

1. Receive subject, topic, difficulty, and question count.
2. Construct a MongoDB query using the provided filters.
3. Count matching questions.
4. Check whether enough questions are available.
5. Use MongoDB `$sample` to randomly select the requested number of questions.
6. Store the selected question IDs in the examination.

Example:

```javascript
const quizzes = await Quiz.aggregate([
    { $match: query },
    { $sample: { size: count } }
]);
```

### 2. Examination Scheduling

Each examination contains a scheduled start time and a duration.

The examination end time is calculated as:

```javascript
const endDateTime = new Date(
    startDateTime.getTime() + durationMinutes * 60000
);
```

The system uses the calculated time to determine examination availability and status.

The status calculation distinguishes:

- Upcoming
- Ongoing
- Completed

### 3. Automatic Answer Evaluation

The backend evaluates answers after submission.

For each submitted answer:

- Find the corresponding question in the examination.
- Compare the selected option with the stored correct answer.
- Increase the score if the answer is correct.

Example:

```javascript
const score = answers.reduce((acc, ans) => {
    const quiz = exam.selectedQuizIds.find(
        q => q._id.toString() === ans.quizId
    );

    return acc +
        (quiz?.correctAnswer === ans.selectedOption ? 1 : 0);
}, 0);
```

The final score is stored in the Attempt collection.

### 4. Examination Ranking

The system retrieves examination attempts and sorts participants by score in descending order.

```javascript
const attempts = await Attempt.find({ exam: examId })
    .populate('user', 'name email')
    .sort({ score: -1 });
```

The result contains:

- Rank
- Participant ID
- Participant name
- Email
- Score
- Submission timestamp

---

## REST API Reference

The backend exposes RESTful endpoints under `/api`.

**Base URL:**

```text
http://localhost:5000/api
```

Most endpoints require JWT authentication through the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication APIs

Base path: `/api/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Register a user | Public |
| POST | `/login` | Authenticate a user | Public |

Registration request:

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "participant"
}
```

Login request:

```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

### Quiz Management APIs

Base path: `/api/quizzes`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Retrieve questions with filters | Admin |
| POST | `/` | Create a question | Admin |
| PUT | `/:id` | Update a question | Admin |
| DELETE | `/:id` | Delete a question | Admin |
| GET | `/subjects` | Retrieve distinct subjects | Authenticated |
| GET | `/topics?subject=Math` | Retrieve topics | Authenticated |
| GET | `/filter-options` | Retrieve subject and topic filters | Authenticated |

Example question creation:

```json
{
    "subjectName": "Mathematics",
    "topicName": "Algebra",
    "questionText": "What is 5 + 5?",
    "options": [
        "8",
        "9",
        "10",
        "11"
    ],
    "correctAnswer": "10",
    "label": "basic"
}
```

### Examination APIs

Base path: `/api/exams`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/` | Create an examination | Setter |
| POST | `/self` | Create a personal practice examination | Participant |
| PUT | `/allow` | Add an allowed participant | Authenticated; ownership checked in service |
| GET | `/available` | Retrieve available examinations | Participant |
| GET | `/:id/questions` | Retrieve examination questions | Participant |
| GET | `/:id/results` | Retrieve examination results and ranking | Setter / Admin |

Example dynamic examination request:

```json
{
    "title": "Mathematics Assessment",
    "quizSelectionType": "dynamic",
    "startDateTime": "2027-01-10T10:00:00.000Z",
    "durationMinutes": 30,
    "dynamicCriteria": {
        "subject": "Mathematics",
        "topic": "Algebra",
        "label": "basic",
        "count": 10
    }
}
```

Example manual examination request:

```json
{
    "title": "General Knowledge Test",
    "quizSelectionType": "manual",
    "startDateTime": "2027-01-10T10:00:00.000Z",
    "durationMinutes": 30,
    "selectedQuizIds": [
        "QUESTION_OBJECT_ID_1",
        "QUESTION_OBJECT_ID_2"
    ]
}
```

### Attempt APIs

Base path: `/api/attempts`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/submit` | Submit examination answers | Participant |
| GET | `/my` | Retrieve personal examination attempts | Participant |

Example submission:

```json
{
    "examId": "EXAM_OBJECT_ID",
    "answers": [
        {
            "quizId": "QUESTION_OBJECT_ID_1",
            "selectedOption": "10"
        },
        {
            "quizId": "QUESTION_OBJECT_ID_2",
            "selectedOption": "25"
        }
    ]
}
```

### API Documentation

Swagger UI is configured in the backend.

After starting the backend, access:

```text
http://localhost:5000/api-docs
```

---

## Installation and Setup

### Prerequisites

Install the following tools:

- Node.js
- npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/nafijimtiaz/Quiz-Management-System.git
```

Navigate into the project directory:

```bash
cd Quiz-Management-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory.

Configure the environment variables as described below.

Start the backend using the start script configured in `package.json`.

The backend should be available at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory.

Configure the frontend API URL:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React development server using the start script configured in `package.json`.

The frontend should be available at:

```text
http://localhost:3000
```

---

## Environment Variables

### Backend Configuration

Create:

```text
backend/.env
```

Example:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/mcq_management_system

JWT_SECRET=replace_with_a_long_random_secret
```

**Important:** These are the expected configuration values for the documented application setup. Confirm the variable names against your database connection and server startup files before deployment.

Never commit your `.env` file to GitHub.

### Frontend Configuration

Create:

```text
frontend/.env
```

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Database Seeding

The backend contains a seed script:

```text
backend/src/seed.js
```

It includes sample users and MCQ questions for testing.

The sample accounts defined in the seed file are:

| Role | Email | Password |
|---|---|---|
| Admin | admin@quiz.io | admin123 |
| Setter | setter@quiz.io | setter123 |
| Participant | alice@quiz.io | alice123 |
| Participant | bob@quiz.io | bob123 |

These are development-only credentials. Do not use them in a production environment.

Run the seed file using Node.js from the backend directory:

```bash
node src/seed.js
```

Make sure MongoDB is running and the database environment variables are configured.

---

## Application Workflow

The general application workflow is illustrated below.

```mermaid
flowchart TD
    A[User Visits Application] --> B[Register / Login]
    B --> C{User Role}
    
    C -->|Admin| D[Manage Question Bank]
    D --> E[Create / Update / Delete MCQs]
    
    C -->|Setter| F[Create Examination]
    F --> G{Question Selection}
    G -->|Manual| H[Select Questions]
    G -->|Dynamic| I[Apply Filters and Random Selection]
    H --> J[Configure Schedule]
    I --> J
    J --> K[Manage Participants]
    
    C -->|Participant| L[View Available Exams]
    L --> M[Take Examination]
    M --> N[Submit Answers]
    N --> O[Automatic Evaluation]
    O --> P[Store Attempt]
    P --> Q[Display Results]
    Q --> R[Generate Ranking]
```

---

## Security and Access Control

The application implements several security mechanisms.

### Password Security

- Passwords are hashed using bcryptjs.
- Plain-text passwords are not stored in the database.
- Password verification is performed during login.

### JWT Authentication

- JWT tokens are generated after successful authentication.
- Protected API routes verify the token.
- User information is attached to the request after successful verification.

### Role-Based Authorization

The system uses role-based middleware to restrict access to specific routes.

Supported roles:

- Admin
- Setter
- Participant

### Examination Security

- Correct answers are removed from the examination question response.
- Examination access is restricted to allowed participants.
- Examination start time is checked.
- Submission time is validated on the backend.
- Duplicate attempts are restricted through a unique database index.

---

## Future Improvements

The following features can further improve the system.

- [ ] Admin user management and role management.
- [ ] More advanced examination analytics.
- [ ] Export examination results to PDF and CSV.
- [ ] Email notifications for examination schedules.
- [ ] Question import using CSV or Excel.
- [ ] Multiple examination attempts with configurable policies.
- [ ] Negative marking and partial scoring.
- [ ] Question shuffling for each participant.
- [ ] Examination activity monitoring.
- [ ] Real-time leaderboard.
- [ ] Pagination for large question banks.
- [ ] Advanced search and filtering.
- [ ] Comprehensive unit and integration testing.
- [ ] Improved API validation and error handling.
- [ ] Deployment with CI/CD integration.

---

## Author

**Nafij Imtiaz**

Computer Science and Engineering  
Islamic University, Bangladesh

**GitHub:** [nafijimtiaz](https://github.com/nafijimtiaz)

**Project Repository:** [Quiz Management System](https://github.com/nafijimtiaz/Quiz-Management-System)

---

## License

This project is developed for educational and portfolio purposes.

A formal open-source license can be added to the repository if the project is intended for public reuse.

---

**Built with the MERN Stack.**
