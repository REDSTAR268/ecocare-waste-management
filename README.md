# EcoCare — Waste Management & Recycling Platform

EcoCare is a responsive waste management and recycling platform designed to help users explore waste collection services, submit collection requests, track their requests, and learn about responsible recycling.

## Features

- **Home Page:** Introduction to EcoCare and its waste management services.
- **Services:** Explore available waste collection services.
- **Request Collection:** Submit a waste collection request through an interactive form.
- **My Requests:** View previously submitted collection requests.
- **Track Collection:** Look up collection request information and monitor its status.
- **Recycling Guide:** Learn how to sort and recycle different types of waste.
- **Request Management:** Store and manage request information using browser local storage.
- **Responsive Design:** Layout designed to work across desktop, tablet, and mobile screens.

## Technologies Used

- React
- JavaScript
- Vite
- Tailwind CSS v4
- React Router
- ESLint
- Browser Local Storage

## Project Structure

```text
waste-management/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── NavIcon.jsx
│   │   ├── Navbar.jsx
│   │   ├── RequestCard.jsx
│   │   ├── ServiceCard.jsx
│   │   └── StatusBadge.jsx
│   ├── data/
│   │   ├── recycling.js
│   │   └── services.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── MyRequests.jsx
│   │   ├── RecyclingGuide.jsx
│   │   ├── RequestCollection.jsx
│   │   ├── Services.jsx
│   │   └── TrackCollection.jsx
│   ├── utils/
│   │   └── requestStorage.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js
```

## Getting Started

Follow these steps to run EcoCare locally.

### 1. Clone the repository

```bash
git clone https://github.com/REDSTAR268/ecocare-waste-management.git
```

### 2. Navigate to the project directory

```bash
cd ecocare-waste-management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Check code using ESLint |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Data Storage

EcoCare uses the browser's Local Storage to save collection request information.

This is a frontend demonstration project. It does not currently use a backend database or connect to a real waste collection service. Request information is stored locally in the browser where the application is used.

## Project Validation

The project has successfully passed:

- ESLint code checks.
- Vite production build.

## Future Improvements

- Backend database integration.
- User authentication and account management.
- Real-time collection updates.
- Integration with actual waste collection services.
- Administrative dashboard.

## Author

**REDSTAR268**

GitHub: https://github.com/REDSTAR268

## License

No license has currently been specified for this repository.
