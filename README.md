# 🚀 EliteCode

EliteCode is a full-stack web application where users can **solve coding
problems, visualize algorithms, learn via video tutorials, and manage
problems with an admin panel**.\
This project is built with **Node.js (backend)** and **Vite + React
(frontend)**.

------------------------------------------------------------------------

## 📂 Project Structure

EliteCode/ │── backend/ \# Node.js + Express server │── frontend/ \#
React + Vite client │── README.md

------------------------------------------------------------------------

## ⚡ Tech Stack

### 🔙 Backend

-   **Node.js** -- JavaScript runtime
-   **Express.js** -- Web framework for APIs
-   **MongoDB** -- NoSQL database
-   **Redis** -- Caching & session management
-   **Cloudinary** -- Image & video storage
-   **JWT** -- Authentication

### 🎨 Frontend

-   **React.js** -- UI library
-   **Vite** -- Fast build tool
-   **Redux Toolkit** -- State management
-   **Tailwind CSS** -- Styling

------------------------------------------------------------------------

## ✨ Features

-   🔑 **User Authentication** -- Signup, login, and secure JWT-based
    authentication.
-   📘 **Problem Solving** -- Users can attempt coding problems and
    submit solutions.
-   📊 **DSA Visualizers** -- Interactive visualizers for:
    -   Sorting Algorithms
    -   Searching Algorithms
    -   Graphs
    -   Trees
    -   Stack & Queue
-   🎥 **Video Learning Section** -- Learn with video tutorials uploaded
    by admins.
-   📜 **Editorials** -- Access problem explanations and solutions.
-   🧾 **Submission History** -- Track past problem submissions.
-   ⚡ **AI Chat Support** -- Built-in AI chat for coding assistance.
-   🛠 **Admin Panel** -- Admins can:
    -   Upload and manage problems
    -   Upload and manage solution videos
    -   Update or delete problems/videos

------------------------------------------------------------------------

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

``` bash
git clone https://github.com/your-username/EliteCode.git
cd EliteCode
```

### 2️⃣ Backend Setup

Go inside the backend folder:

``` bash
cd backend
```

Install dependencies:

``` bash
npm install
```

Create a `.env` file inside the backend folder (outside src/)\
Add the following variables:

``` env
PORT=3000
MONGO_URI=your_mongo_db_connection
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

``` bash
npm run dev
```

✅ Your backend will now run on <http://localhost:3000>

------------------------------------------------------------------------

### 3️⃣ Frontend Setup

Open a new terminal and go inside the frontend folder:

``` bash
cd frontend
```

Install dependencies:

``` bash
npm install
```

Start the frontend development server:

``` bash
npm run dev
```

✅ The frontend will now run on the port shown in your terminal (usually
<http://localhost:5173>)

------------------------------------------------------------------------

## 🌐 Accessing the Application

Open your browser and go to: <http://localhost:5173>\
The frontend will automatically communicate with the backend running on
<http://localhost:3000>

------------------------------------------------------------------------

## 📸 Screenshots (Optional)

## Signin Page
<img width="1919" height="967" alt="Screenshot 2025-09-05 134550" src="https://github.com/user-attachments/assets/febd50bf-f992-4a67-9519-2a1b7a5b07e9" />

## Login Page
<img width="1919" height="959" alt="Screenshot 2025-09-05 134559" src="https://github.com/user-attachments/assets/f43ff598-e516-4460-9a0b-9bda3ad877dd" />

## Home Page
<img width="1919" height="972" alt="Screenshot 2025-09-05 134621" src="https://github.com/user-attachments/assets/0e88734e-2ed1-4c8d-9d83-70e43de2cd0b" />

## Problem Page
<img width="1919" height="958" alt="Screenshot 2025-09-05 134636" src="https://github.com/user-attachments/assets/7e1441a8-e3d9-4426-8418-55ef9990a321" />

## Admin Page
<img width="1886" height="854" alt="Screenshot 2025-09-05 135311" src="https://github.com/user-attachments/assets/1de5dff2-7742-4096-9df2-b90f1875387a" />

