# AI Scribe Notes

## Local Setup with Docker Compose

1. Create a .env file in this folder following the .env.example format. In it, please put an OPEN AI api key. Make sure that you have the paid plan in your account.

2. Build and start all services:

   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

To stop all services:

```bash
docker-compose down
```

## Assumptions

1. The code was highly assisted with AI tool Cursor
2. Due to time constrains, I could only managed to do an AI summary of the note submited.
