# KIWI ATM

**A Full-Stack Interactive ATM Simulation System**

KIWI ATM is a full-stack banking simulation project designed to recreate the experience of using a modern ATM. It combines an interactive ATM interface, simulated banking operations, and a backend API to demonstrate full-stack software development.

The project focuses on realistic ATM interactions, secure transaction processing, clean software architecture, and a user-friendly experience.

> **Project status:** In Development

---

## 1. Project Overview

KIWI ATM aims to provide users with an interactive ATM experience where they can perform common banking operations through a realistic digital ATM interface.

The system will simulate the complete ATM journey, from inserting a debit card and entering a PIN to completing transactions and receiving a printed receipt.

All banking operations use fictional data. No real bank accounts or financial institutions are connected.

## 2. Planned Features

- Debit card insertion and ejection.
- PIN authentication.
- Account balance enquiries.
- Cash withdrawals.
- Cash deposits.
- Money transfers.
- Mini statements and transaction history.
- PIN changes.
- Transaction receipts.
- Animated cash dispensing.
- Interactive wallet and cash collection.
- Transaction success and failure feedback.
- Input validation and transaction security.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript |
| Frontend tooling | Vite |
| Backend | Python, FastAPI |
| Database | MySQL |
| ORM | SQLAlchemy |
| Database migrations | Alembic |
| API | REST, JSON |
| API documentation | OpenAPI, Swagger UI |
| Backend testing | Pytest, HTTPX |
| Frontend testing | Vitest, Playwright |
| Version control | Git, GitHub |

## 4. Project Architecture

The application follows a client-server architecture.

- **Frontend:** Handles the ATM interface, user interactions, animations and display of banking information.
- **Backend:** Handles authentication, banking operations, transaction processing and business logic.
- **Database:** Stores simulated customer accounts, account balances and transaction records.
- **API:** Connects the frontend to the backend using HTTP requests and JSON responses.

## 5. Project Structure

```text
kiwi-atm/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── atm/
│   │   │   ├── common/
│   │   │   └── wallet/
│   │   ├── features/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
├── docs/
│   ├── architecture/
│   ├── design/
│   ├── requirements/
│   └── testing/
│
├── pytest.ini
├── .gitignore
└── README.md
```

## 6. Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- Python 3.13
- Git
- MySQL (required when database integration is implemented)

### Clone the Repository

```bash
git clone https://github.com/charming-leather/kiwi-atm.git
cd kiwi-atm
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend development server will be available at:

`http://localhost:5173`

### Backend Setup

Open a separate terminal from the project root.

Create and activate a virtual environment:

```powershell
py -3.13 -m venv backend/.venv
.\backend\.venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
python -m pip install -r backend/requirements.txt
```

Start the backend:

```powershell
python -m uvicorn app.main:app --reload --app-dir backend
```

The backend API will be available at:

`http://127.0.0.1:8000`

### API Documentation

FastAPI provides interactive API documentation at:

`http://127.0.0.1:8000/docs`

### Health Check

The backend health endpoint is available at:

`http://127.0.0.1:8000/health`

## 7. Testing

### Backend Tests

Run from the project root with the backend virtual environment activated:

```powershell
python -m pytest
```

### Frontend Build

Run from the frontend directory:

```powershell
npm run build
```

### Frontend Lint

```powershell
npm run lint
```

## 8. Security Considerations

Security is an important part of the KIWI ATM design.

Planned security measures include:

- Secure PIN hashing rather than storing plaintext PINs.
- Server-side validation of banking operations.
- Account ownership verification.
- Secure session authentication.
- Transaction integrity and database transactions.
- Protection against duplicate transaction submissions.
- Environment variables for sensitive configuration.
- No real banking credentials or financial data.

## 9. Development Approach

KIWI ATM is developed incrementally using feature-based Git branches.

The development workflow follows:

1. Create a feature branch from the latest `main`.
2. Implement the assigned functionality.
3. Test and verify the changes.
4. Commit the completed work.
5. Push the branch to GitHub.
6. Create a pull request for review.
7. Merge approved changes into `main`.

## 10. Project Purpose

KIWI ATM is being developed as a full-stack software engineering portfolio project.

It demonstrates practical skills in:

- Frontend development and interactive UI design.
- Backend API development.
- Database design and management.
- Authentication and application security.
- Software architecture.
- Automated testing.
- Git version control and collaborative development.

---

**KIWI ATM — A realistic banking experience, built from the ground up.**