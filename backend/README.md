# Galla Backend

Django REST API for Galla.

## Setup

```bash
python -m venv venv
source venv/Scripts/activate   # Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Environment Variables

Create a `.env` file with:

`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`