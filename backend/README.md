# Galla Backend

Django REST Framework backend for Galla.

## Tech Stack

- Django
- Django REST Framework
- PostgreSQL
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
python manage.py makemigrations
python manage.py migrate
```

### 6. Run Development Server

```bash
python manage.py runserver
```

## Django Apps

- `accounts/` - User authentication
- `customers/` - Customer management
- `ledger/` - Credit and payment transactions

## Current Progress

- Django and Django REST Framework configured.
- JWT authentication configured using Simple JWT.
- Supabase PostgreSQL connection established.
- Initial Django migrations completed.
- Customer and Transaction models defined.

Backend API development is in progress.