# Use a official Python version as a parent image
FROM python:3.11-slim

# Set the working directory in the container
WORKDIR /app

# Copy the requirements file into the container
COPY requirements.txt .

# Install the needed packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on (Render uses 10000 by default, but we'll adapt)
ENV PORT 5000
EXPOSE 5000

# Run the application with Gunicorn
# Using a shell to expand the $PORT variable provided by Render
CMD gunicorn --bind 0.0.0.0:$PORT app:app

