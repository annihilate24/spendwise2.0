# SpendWise 2.0 💸

SpendWise 2.0 is a web-based expense tracker. It lets you record expenses, review your spending total and monthly trend, and manage entries stored in MongoDB.

## 🧰 Tech Stack

- **Frontend:** React 19, Vite 8, JavaScript, CSS
- **Backend:** Node.js, Express 5
- **Database:** MongoDB, accessed with Mongoose
- **Other libraries:** Axios for HTTP requests and Recharts for the monthly spending chart

## ✨ Features

- Add expenses with a title, amount, category, and optional date
- View saved expenses with their category, amount, and date
- Edit and delete expenses
- See the total of all saved expenses
- View expense amounts grouped by month in a line chart
- Search expenses by title and filter by category
- Choose from Food, Travel, Shopping, and Other in the interface
- Validate required fields and require a positive amount in the add and edit forms

## 📁 Project Structure

```text
SpendWise2.0/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── components/
│   │   │   ├── EditExpenseModal.jsx
│   │   │   ├── ExpenseCard.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── Header.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## 🔄 Application Workflow

When the React app starts, it requests expenses from the Express API. The frontend sends create, update, and delete requests to the same API. Express routes these requests to the Mongoose `Expense` model, which reads and writes expense documents in MongoDB. The total, title search, category filter, and monthly chart are calculated in the frontend from the expenses returned by the API.

## 🚀 Getting Started

### Prerequisites

- Node.js **20.19+** or **22.12+** (required by the installed Vite version)
- npm
- A MongoDB connection string and a MongoDB instance available to the server

### 1. Clone the repository

Replace `<repository-url>` with the URL of this GitHub repository.

```bash
git clone <repository-url>
cd SpendWise2.0
```

### 2. Install dependencies

Install the backend dependencies from the repository root, then install the frontend dependencies:

```bash
npm install
cd client
npm install
cd ..
```

### 3. Configure the server environment

Create `server/.env` with the following variables:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/spendwise
PORT=5000
```

`MONGODB_URI` is required. Use a connection string that works for your MongoDB setup. `PORT` is optional and defaults to `5000`. The frontend currently sends API requests to `http://localhost:5000`, so keep the backend on that port for the default local setup.

### 4. Start the backend

In one terminal, run the server from its directory:

```bash
cd server
node server.js
```

The server connects to MongoDB before it starts listening. Check the terminal for a successful database connection and the listening port.

### 5. Start the frontend

In a second terminal, from the repository root, run:

```bash
cd client
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To create a frontend production build, run `npm run build` from the `client` directory.

## 📡 API Endpoints

The expense routes are mounted at `http://localhost:5000/api/expenses`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Return all expenses |
| `POST` | `/` | Create an expense |
| `PUT` | `/:id` | Update an expense by its MongoDB document ID |
| `DELETE` | `/:id` | Delete an expense by its MongoDB document ID |

For `POST`, `title`, `amount`, and `category` are required by the model. `date` defaults to the current date when omitted, and `description` is an optional model field. For `PUT`, send the fields to update. The API returns the updated expense when the ID is found.

Example request body for `POST /api/expenses`:

```json
{
  "title": "Groceries",
  "amount": 850,
  "category": "Food",
  "date": "2026-12-25"
}
```

The server also responds to `GET /` with a welcome message.
