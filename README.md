Bundle Builder

A React-based Bundle Builder application that allows users to create a custom bundle by selecting products through a multi-step interface. The project focuses on providing a clean, responsive, and intuitive user experience while keeping the code modular and maintainable.

---

 Tech Stack

* React
* Vite
* JavaScript (ES6+)
* CSS
* JSON (Local Data)

---

 Features

* Multi-step bundle building workflow
* Product selection with dynamic updates
* Local JSON data integration
* Responsive user interface
* Modular React component architecture
* Fast development using Vite

---

 📁 Project Structure

```text
bundle-builder/
│── public/
│── src/
│   ├── components/
│   ├── data/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│── package.json
│── package-lock.json
│── vite.config.js
│── README.md
```

---

 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Hima93511/bundle-builder.git
```

Navigate to the project folder:

```bash
cd bundle-builder
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

 📊 Data Source

The application uses local JSON data to populate products and bundle options. No external API or backend service is required.

---

 Design Decisions

* Used React functional components for better readability and maintainability.
* Kept product data in local JSON to simplify development and avoid backend dependencies.
* Structured the project into reusable components.
* Focused on a clean and responsive user interface.

---

 Trade-offs

* Product data is static and stored locally.
* No backend or database integration.
* User selections are not persisted after refreshing the page.

---

 Future Improvements

* Backend API integration
* Database support
* User authentication
* Save and restore bundle selections
* Improved validation and error handling
* Unit and integration testing

---

 Author

Himanshu Garg

GitHub: https://github.com/Hima93511
