# Galla Backend

Django REST Framework backend for Galla.

## Tech Stack

- Django
- Django REST Framework
- PostgreSQL (Supabase)
- Simple JWT

## Setup

### 1. Create Virtual Environment

```bash
python -m venv venv
```

### 2. Activate Virtual Environment

**Windows PowerShell:**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows CMD:**
```cmd
venv\Scripts\activate.bat
```

**Linux/macOS:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Variables

Create a `.env` file in the backend directory with the required database credentials:

```env
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=
```

Keep your `.env` file private. Never commit secrets to GitHub.

### 5. Database Migrations

```bash
python manage.py migrate
```

### 6. Run Development Server

```bash
python manage.py runserver
```

## Django Apps

- `accounts/` - Authentication and profile
- `customers/` - Customer management
- `ledger/` - Credit and payment transactions

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | Register a shop owner |
| POST | `/api/auth/login/` | Log in |
| POST | `/api/auth/refresh/` | Refresh access token |
| POST | `/api/auth/logout/` | Log out |
| GET, PATCH | `/api/auth/me/` | View and update profile |
| GET, POST | `/api/customers/` | List and add customers |
| PATCH | `/api/customers/<id>/` | Edit a customer |

Ledger endpoints (transaction history, add credit, add payment) are defined in `ledger/urls.py`.

## Current Progress

- Authentication with rate limiting is working.
- Customer list, creation, editing and profile APIs are working.
- Customer ledger, add credit and add payment are working.
- A payment cannot exceed the customer's balance.
- Customer delete API is next.