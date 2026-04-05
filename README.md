# 🌾 AI Crop Disease Detection System

## 🚀 Overview

This project is an AI-powered web application that allows users to upload crop images and detect plant diseases. It provides detailed insights including disease name, symptoms, treatment, and prevention using Gemini AI.

---

## ✨ Features

* 📸 Upload crop/leaf images
* 🤖 AI-based disease detection (Gemini 2.5 Flash)
* 🌱 Crop identification
* 🦠 Disease detection
* 📋 Symptoms explanation
* 💊 Treatment suggestions
* 🛡 Prevention tips
* ⚡ Fast and simple UI

---

## 🛠 Tech Stack

### Frontend

* React (Vite)
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* Multer (for image upload)

### AI

* Google Gemini API (gemini-2.5-flash)

---

## 📁 Project Structure

```
aicropdetection/
│
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   ├── App.jsx
│   ├── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/shivammmmm/aicropdetection.git
cd aicropdetection
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
```

👉 Create a `.env` file inside backend folder:

```
GEMINI_API_KEY=your_api_key_here
```

👉 Run backend:

```
node server.js
```

---

### 3️⃣ Setup Frontend

```
cd ../frontend
npm install
npm run dev
```

👉 Open in browser:

```
http://localhost:5173
```

---

## 🧠 How it Works

1. User uploads a crop image
2. Image is sent to backend server
3. Backend sends image to Gemini AI
4. AI analyzes and returns structured data (JSON)
5. Frontend displays:

   * Crop name
   * Disease
   * Symptoms
   * Treatment
   * Prevention

---

## ⚠️ Important Notes

* `.env` file is required (API key)
* `node_modules` is not included → run `npm install`
* Internet connection required for AI API

---

## 🎯 Future Improvements

* 🌍 Multi-language support (Hindi/English)
* 📊 Confidence score display
* 📱 Mobile responsive UI
* ☁️ Cloud deployment

---

## 👨‍💻 Author

**Shivam Patel**

---

## ⭐ If you like this project

Give it a star on GitHub ⭐
