# Galla

Galla is a digital Udhaar Khata application that helps local shopkeepers manage customer records and track credit and payments.

## Tech Stack

- Frontend: React, Tailwind CSS, TanStack Query
- Backend: Django, Django REST Framework
- Database: PostgreSQL (Supabase)
- Authentication: JWT (access token in memory, refresh token in an httpOnly cookie)

## Project Structure

- `frontend/` - React application
- `backend/` - Django REST API
- `docs/` - Project documentation

## Features

### Completed

- Shop owner registration, login and logout
- Session restore on page reload
- Rate limiting on login and registration
- Customer list with search and balance
- Add and edit customer
- Customer ledger with transaction history
- Add credit (with optional due date) and add payment
- Profile view and editing

### Planned for V1

- Customer delete
- Overdue list
- Deployment (Vercel and Render) and PWA support

## Development Status

In development. Authentication, customers, the ledger, credit and payment entries, and profile and customer editing are working. The overdue list and deployment are next.