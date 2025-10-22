# 🌦️ Weather API – Backend Developer Coding Challenge

A simple RESTful API built with **Node.js**, **Express**, **TypeORM**, and **PostgreSQL** that integrates with the **OpenWeatherMap API**.  
It fetches current weather data for cities, stores it in a database, and exposes endpoints to manage and query that data.

---

## 🧩 Features

- 🌤️ Fetch current weather data from OpenWeatherMap  
- 🗃️ Store and manage records in PostgreSQL using TypeORM  
- 🧾 CRUD operations for weather data  
- ✅ Input validation via `class-validator` and `class-transformer`  
- ⚠️ Comprehensive error handling (validation, API, and server errors)  
- 📘 API documentation with Swagger UI  
- 🔐 (Bonus) JWT authentication support  
- 🧪 (Bonus) Jest + Supertest integration tests  
- 🐳 (Bonus) Docker & Docker Compose for easy setup  
- ⚡ (Bonus) Redis caching for weather data  

---

## 🛠️ Tech Stack

| Layer        | Technology         |
|---------------|--------------------|
| Runtime       | Node.js (v18+)     |
| Framework     | Express.js         |
| ORM           | TypeORM            |
| Database      | PostgreSQL         |
| API Client    | Axios              |
| Validation    | class-validator, class-transformer |
| Docs          | Swagger UI + swagger-jsdoc |
| Testing (opt) | Jest, Supertest    |
| Container (opt) | Docker, Docker Compose |
| Cache (opt)   | Redis (via ioredis) |

---

## 🚀 Getting Started

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/weather-api.git
cd weather-api
```
### 2. Install Dependencies
```bash
npm install
```
### 3. Set Up Environment Variables
Create a .env file based on the provided example:
```bash
cp .env.example .env
```
Edit .env and fill in the required values:
```bash
PORT=3000
DATABASE_URL=postgres://postgres:password@localhost:5432/weatherdb
OPENWEATHER_API_KEY=your_openweathermap_api_key
JWT_SECRET=your_jwt_secret
REDIS_URL=redis://localhost:6379
```
### 4. Run PostgreSQL (locally or via Docker)
If you have Docker installed, you can spin up the environment:
```bash
docker-compose up -d
```
This starts:
PostgreSQL (on port 5432)
Redis (on port 6379)
The app (on port 3000)
### 5. Run the App in Development
```bash
npm run dev
```
The API will start at http://localhost:3000

📚 API Endpoints
Weather Routes
Method	Endpoint	Description
GET	/weather	Retrieve all weather records
GET	/weather/:id	Retrieve a weather record by ID
POST	/weather	Fetch current weather from OpenWeatherMap and store it
PUT	/weather/:id	Update an existing record
DELETE	/weather/:id	Delete a record
GET	/weather/latest/:cityName	Retrieve the most recent record for a city

### Example Request
```bash
curl -X POST http://localhost:3000/weather \
  -H "Content-Type: application/json" \
  -d '{"cityName": "London", "country": "UK"}'
```
### Example Response
```bash
{
  "id": "b7f33a4a-64c1-4a1a-b89d-22f8939b2b32",
  "cityName": "London",
  "country": "GB",
  "temperature": 14.2,
  "description": "clear sky",
  "humidity": 63,
  "windSpeed": 3.6,
  "fetchedAt": "2025-10-22T12:30:00.000Z",
  "createdAt": "2025-10-22T12:30:00.000Z",
  "updatedAt": "2025-10-22T12:30:00.000Z"
}
```
🧪 Running Tests
```bash
npm run test
```
Tests are implemented using Jest and Supertest for integration testing.

🐳 Docker Setup (optional)
To build and run with Docker:
```bash
docker-compose up --build
```
Then open: http://localhost:3000/docs

🔐 Authentication (Bonus)
Certain routes (e.g., POST/PUT/DELETE) can be protected with JWT.
Example header:
```bash
Authorization: Bearer <token>
```
You can issue a token by logging in through the /auth/login endpoint.

⚡ Caching
The app uses Redis to cache API responses from OpenWeatherMap for 5 minutes to reduce API calls and handle rate limits.

🧰 Useful Commands
Command	Description
npm run dev	Run in dev mode with auto-reload
npm run build	Compile TypeScript to JavaScript
npm start	Run the compiled app
npm test	Run test suite

🧾 Swagger Documentation
Interactive API docs are available at:
👉 http://localhost:3000/docs

✨ Author
Farzaneh Najafipoor
📧 fn.najafipoor@gmail.com
