# 🏨 Hotel Booking System

A full-stack Java web application built for VTU Internship Project.

## Tech Stack
- **Backend**: Spring Boot 3.2, Spring Data JPA, H2 In-Memory Database, Lombok
- **Frontend**: React.js 18, Axios, React Router, Recharts

## Features
- 🛏️ Room Management (Add, Edit, Delete — SINGLE/DOUBLE/DELUXE/SUITE)
- 📋 Booking Management (Check-in, Check-out, Cancel)
- 👥 Guest Directory (Add, Edit, Delete, Search)
- 📊 Dashboard with charts
- 🔍 Search bookings by guest name
- ⚠️ Global Exception Handling

## How to Run

### Backend
1. No DB setup needed — uses H2 in-memory database
2. Run: `mvn spring-boot:run`
3. Runs on: http://localhost:8083

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`
4. Opens at: http://localhost:3000
