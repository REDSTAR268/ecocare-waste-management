# EcoCare — Waste Management & Recycling Platform

EcoCare is a responsive waste management and recycling demonstration platform built with React. It helps users explore waste collection services, learn how to recycle different materials, submit demonstration collection requests, and track saved requests.

## Features

- **Home:** Introduction to EcoCare and featured services.
- **Services:** Explore available waste management services.
- **Recycling Guide:** Learn how to sort and recycle six categories of waste.
- **Request Collection:** Submit a collection request using a validated form.
- **Track Collection:** Search for a request using its reference number.
- **My Requests:** View saved requests and filter them by status.
- **Dark Mode:** Switch between light and dark themes.
- **Responsive Navigation:** Navigate using the desktop menu or mobile hamburger menu.

## Technologies

- React
- Vite
- React Router
- Tailwind CSS
- JavaScript
- HTML and CSS
- Browser localStorage

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Run code checks

```bash
npm run lint
```

### 4. Create a production build

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

## Data Storage

This is a frontend demonstration project. Collection requests are stored in the browser using localStorage.

There is no real collection service, backend database, or automatic collection scheduling. Request statuses are demonstration data.

## Project Structure

```text
src/
├── assets/
├── components/
├── data/
├── pages/
├── utils/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Important Note

EcoCare is an educational demonstration project and does not provide actual waste collection services.