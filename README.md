# 📌 Task 7 – Fetch and Display Data from Public API

## 📖 Project Description

This project demonstrates how to use the JavaScript Fetch API to retrieve user data from a public API and display it dynamically on a webpage.

The application fetches user information from:

https://jsonplaceholder.typicode.com/users

It then displays each user's Name, Email, and Address in a styled card layout.

---

## 🎯 Objective

- Use Fetch API to request data from a public API
- Parse the JSON response using response.json()
- Dynamically display user data on the webpage
- Handle network errors properly
- Style the displayed data using CSS

---

## 🛠 Tools Used

- HTML
- CSS
- JavaScript (Fetch API)
- VS Code
- Chrome Browser

---

## 🚀 Features

- Fetch user data from API
- Parse JSON using response.json()
- Display:
  - Name
  - Email
  - Address (Street & City)
- Reload button to refetch data
- Error handling using .catch()
- Clean and responsive UI design

---

## 📂 Project Structure

Task7-FetchAPI/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

## ⚙️ How It Works

1. The fetch() function sends a request to the API.
2. The response is converted into JSON using response.json().
3. The data is looped using forEach().
4. User details are dynamically inserted into the HTML container.
5. Errors are handled using a .catch() block.

---

## 🧪 How to Run the Project

1. Download or clone the project.
2. Open the folder in VS Code.
3. Open index.html in the browser.
4. Click the "Reload Data" button to fetch users.

---

## 🌐 Error Handling Test

To test error handling:

1. Turn off your internet connection.
2. Click the "Reload Data" button.
3. An error message will be displayed.

---

## ✅ Learning Outcomes

Through this project, I learned:

- How APIs work
- How to use Fetch API
- How to parse JSON data
- DOM manipulation
- Error handling in JavaScript
- Basic UI styling with CSS

