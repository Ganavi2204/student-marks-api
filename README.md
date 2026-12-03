# Student Marks API

A REST API built using Node.js and Express.js to manage student marks, calculate individual averages, and calculate the overall class average.

## Technologies Used
- Node.js
- Express.js
- JavaScript

## How to Run

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

5. Open `http://localhost:3000/students` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students with their average marks |
| GET | `/students/:id` | Get a specific student by ID |
| GET | `/stats` | Get the overall class average |
| GET | `/students?branch=CSE` | Filter students by branch |
| GET | `/students/top` | Get the student with the highest average |

## Testing

Tested the endpoints using a web browser:

- `/students` – Verified all student averages.
- `/students/6` – Verified individual student details.
- `/students/99` – Verified 404 error for an invalid ID.
- `/stats` – Checked the class average.
- `/students?branch=CSE` – Verified branch filtering.
- `/students/top` – Verified the highest-scoring student.

## Errors Encountered and Solutions

- **Cannot GET /** – The root URL had no route. Used the available API endpoints instead.
- Ensured `/students/top` was placed before `/students/:id` to avoid route conflicts.

## Hardest Part

The hardest part was implementing dynamic average calculations and understanding how Express routes handle requests. Implementing branch filtering and finding the top student also helped me understand JavaScript array methods better.