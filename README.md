# AirBooking – Flight Booking Management System

A full-stack flight booking platform developed using **React.js, Django REST Framework (DRF), and PostgreSQL**. The application provides user authentication, administrator approval, flight search, booking management, simulated payment processing, and an administrative dashboard.

## 1. Project Overview

AirBooking is designed to simplify the flight reservation process by providing a centralized platform where users can register, search for available flights, reserve seats, and manage their bookings.

The system also includes an administrative interface for managing user registrations and flight inventory.

### Key Objectives

- Provide a user-friendly flight booking experience.
- Implement secure authentication using JWT.
- Introduce an administrator-based user approval workflow.
- Manage flight availability and seat reservations.
- Provide booking and payment simulation.
- Allow administrators to manage flights and user accounts.

## 2. Technology Stack

### Frontend
- React.js
- JavaScript
- Vite
- Bootstrap
- Axios
- React Router
- React Icons

### Backend
- Python
- Django
- Django REST Framework
- Django REST Framework Simple JWT

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## 3. Features

### User Authentication
- User registration and login.
- JWT-based authentication.
- Access and refresh token management.
- Automatic access-token refreshing.
- Administrator approval before user access.

### Flight Management
- View available flights.
- Search flights by departure airport.
- Search flights by arrival airport.
- Filter flights by travel date.
- View detailed flight information.
- Display flight availability and status.

### Booking Management
- Enter passenger information.
- Select the number of seats.
- Calculate the total booking fare.
- Validate seat availability.
- Create flight reservations.
- View booking information.

### Payment
- Simulated payment workflow.
- Payment status tracking.
- Booking confirmation after payment.

### My Trips
- View personal bookings.
- Track booking status.
- Access reservation details.

### Admin Dashboard
- View pending user registrations.
- Approve or reject user accounts.
- Add new flights.
- Update existing flight details.
- Delete flights.
- Manage flight availability and status.

## 4. System Architecture

The application follows a client-server architecture.

```text
             React Frontend
                   |
                   |
              Axios API
                   |
                   |
          Django REST Framework
                   |
          ---------------------
          |         |         |
       Accounts  Flights  Bookings
          |         |         |
          ---------------------
                   |
                   |
              PostgreSQL
```

The React frontend communicates with the Django REST Framework backend through REST APIs. PostgreSQL stores application data, including user accounts, flight information, and bookings.

## 5. Project Structure

```text
AirBooking/
│
├── backend/
│   ├── accounts/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── flights/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── bookings/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

Follow these instructions to run the project locally.

### Prerequisites

Make sure the following are installed:

- Python 3.10 or later
- Node.js and npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd AirBooking
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
SECRET_KEY=your-django-secret-key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_NAME=airbooking_db
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_HOST=localhost
DB_PORT=5432
```

Replace the database credentials with your PostgreSQL configuration.

### Step 4: Database Configuration

Create a PostgreSQL database named:

```sql
CREATE DATABASE airbooking_db;
```

Ensure that the database credentials in the backend `.env` file match your PostgreSQL configuration.

### Step 5: Apply Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### Step 6: Create an Administrator Account

```bash
python manage.py createsuperuser
```

If administrator login is restricted by the account approval workflow, ensure the administrator account has the appropriate approval status.

### Step 7: Run the Backend Server

```bash
python manage.py runserver
```

Backend server:

```text
http://127.0.0.1:8000/
```

Django Admin:

```text
http://127.0.0.1:8000/admin/
```

## 7. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory using `.env.example`.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/
```

Start the React development server:

```bash
npm run dev
```

Frontend application:

```text
http://localhost:5173/
```

## 8. API Endpoints

The backend exposes RESTful API endpoints for authentication, flight management, and bookings.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | Register a new user |
| POST | `/api/auth/login/` | User login |
| POST | `/api/auth/token/refresh/` | Refresh access token |
| GET | `/api/auth/admin/users/pending/` | View pending users |
| POST | `/api/auth/admin/users/<id>/approve/` | Approve a user |
| POST | `/api/auth/admin/users/<id>/reject/` | Reject a user |

### Flights

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/flights/` | List flights |
| POST | `/api/flights/` | Create a flight |
| GET | `/api/flights/search/` | Search available flights |
| GET | `/api/flights/<id>/` | Retrieve flight details |
| PUT | `/api/flights/<id>/` | Update flight |
| PATCH | `/api/flights/<id>/` | Partially update flight |
| DELETE | `/api/flights/<id>/` | Delete flight |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings/` | Create a booking |
| GET | `/api/bookings/my-trips/` | Retrieve personal bookings |

Additional booking and payment endpoints are defined by the booking application.

## 9. User Approval Workflow

The application implements an administrator-controlled registration process.

1. A new user registers through the application.
2. The account is assigned a `pending` approval status.
3. The administrator views pending registrations.
4. The administrator approves or rejects the account.
5. Approved users can log in and access the booking features.

## 10. Booking Workflow

1. The user logs into the application.
2. The user searches for available flights.
3. The user selects a flight and views its details.
4. Passenger information and seat quantity are submitted.
5. The backend validates seat availability and creates a booking.
6. The user proceeds to the simulated payment process.
7. The booking information is available through My Trips.

## 11. Security

The application incorporates the following security mechanisms:

- JWT-based authentication.
- Access and refresh token management.
- Role-based administrative access.
- Administrator-controlled account approval.
- Protected API endpoints.
- Environment-based configuration for sensitive credentials.

Environment files containing actual credentials are excluded from version control.

## 12. Future Enhancements

Potential enhancements include:

- Integration with real-time flight data providers such as AirLabs or OpenSky.
- Email notifications for account approval and booking confirmation.
- Background task processing using Celery.
- Integration with a real payment gateway.
- Advanced flight filtering and booking management.

## 13. Author

Developed as a full-stack development project using React.js, Django REST Framework, and PostgreSQL.
```

## Before uploading to GitHub

There are three things I want to verify before we finalize this README:

1. Whether your payment workflow is fully working with simulated payment.
2. Whether booking cancellation is implemented.
3. Whether real-time flight status API integration and email notifications are implemented.

I have listed external flight API integration and email notifications as future enhancements because I don't have confirmation that those integrations are complete.

**Next:** We should verify the README's API endpoint list against your actual `bookings/urls.py` and `accounts/urls.py` so that every documented endpoint is accurate.