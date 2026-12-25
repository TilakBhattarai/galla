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
- Add customer
- View-only profile page

### Planned for V1

- Customer details, edit and delete
- Customer ledger with transaction history
- Credit and payment entries with optional due dates
- Overdue list
- Deployment (Vercel and Render) and PWA support

## Development Status

In development. Authentication, customer listing and creation, and the profile page are working. Transaction APIs and the customer ledger are next.