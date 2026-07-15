FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY backend/requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
<<<<<<< HEAD
COPY backend/app /app
=======
COPY backend/app /app/app
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

# Expose port
EXPOSE 8000

# Run application
<<<<<<< HEAD
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
=======
CMD ["python", "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
