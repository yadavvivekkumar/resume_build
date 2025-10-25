🧠 Smart Resume Builder
📌 Project Overview

A web application to create professional resumes using templates and user input. Supports PDF export and optional AI-based resume improvement tips.

⚙️ Tech Stack

Frontend: React.js

Backend: Spring Boot

Database: MySQL / MongoDB

PDF Generator: iText / OpenPDF

AI (Optional): OpenAI or Gemini API

🚀 Features

Template selection

Auto formatting

Resume data form input

PDF export

AI-powered resume tips (optional)

📁 Structure
smart-resume-builder/
│
├── backend/          # Spring Boot code
│   ├── controller/
│   ├── model/
│   ├── service/
│   ├── repository/
│   └── util/
│
└── frontend/         # React code
    ├── components/
    ├── pages/
    └── services/

🔧 Setup Instructions
Backend
cd backend
mvn spring-boot:run

Frontend
cd frontend
npm install
npm start


Backend runs on http://localhost:8080
Frontend runs on http://localhost:3000

📤 API Endpoints (Sample)
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
POST	/api/resume/save	Save resume
GET	/api/resume/{id}	Get resume
POST	/api/resume/export	Export PDF
🧾 PDF & AI

Backend generates PDF using iText/OpenPDF.

AI suggestions (optional) via OpenAI or Gemini API.

📄 License

Open for educational or personal use.
