# Assignment 3 - Expense Tracker
    Name: Sonam Choki
    Student ID: 02240361
    Module: SWE201

---
## App Overview
Expense Tracker is a React Native app built with Expo SDK 54 for managing personal expenses and categories through a clean CRUD workflow.

### Domain and Main Entities

| Entity | Fields |
|---|---|
| Expense | title, amount, date, description, categoryId, categoryName, categoryColor |
| Category | name, color |

---
## State Management Approach

The app uses Zustand for global state management because it is lightweight, simple to wire into React Native, and easy to persist with AsyncStorage.

| Store | Responsibility |
|---|---|
| useAuthStore | User session, token, and authentication status; persisted in AsyncStorage |
| useExpenseStore | Expenses, categories, search query, and selected filter; categories and selectedFilter are persisted while expenses are fetched fresh from the backend |

On app start, the persisted Zustand state is restored before the UI renders, so user preferences and session state survive app restarts.

---
## Backend Details

### Technology or Service Used

The backend is powered by mockapi.io, which provides a simple REST API for local-style CRUD operations without needing a custom server.

### Backend Setup

1. Create a free account at mockapi.io.
2. Create a new project.
3. Copy the project base URL.
4. Add the base URL to your environment as `EXPO_PUBLIC_API_BASE_URL`, for example:

```bash
EXPO_PUBLIC_API_BASE_URL=https://your-project-id.mockapi.io/api/v1
```

5. Create these resources in mockapi.io:

#### categories

| Field | Type |
|---|---|
| name | String |
| color | String |

#### expenses

| Field | Type |
|---|---|
| title | String |
| amount | Number |
| date | String |
| description | String |
| categoryId | String |
| categoryName | String |
| categoryColor | String |

### Main Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | /categories | Get all categories |
| POST | /categories | Create a new category |
| PUT | /categories/:id | Update an existing category |
| DELETE | /categories/:id | Delete a category |
| GET | /expenses | Get all expenses |
| GET | /expenses/:id | Get one expense by ID |
| POST | /expenses | Create a new expense |
| PUT | /expenses/:id | Update an existing expense |
| DELETE | /expenses/:id | Delete an expense |

---
## Setup Instructions

### Install Dependencies

```bash
npm install
npm install zustand axios @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
```

### Run the App

Android:

```bash
npm run android
```

iOS:

```bash
npm run ios
```

General Expo start command:

```bash
npm start
```

### Connect to the Backend

Create a `.env` file in the project root and set `EXPO_PUBLIC_API_BASE_URL` to your mockapi.io project URL ending in `/api/v1`. Then restart the Expo bundler so the app picks up the new environment variable.

---
## Known Limitations

- Authentication is local and dummy only; there is no real server-side auth.
- The date field is a plain text input in YYYY-MM-DD format rather than a date picker.
- mockapi.io free-tier limits may slow down repeated requests or bulk operations.
- Screenshots and recordings must be added manually to the README.

---
## Screenshots
1. Login and Sign in screen

    <img src="screenshots/login.png" alt="Alt text" width="200">
    <img src="screenshots/sign_in.png" alt="Alt text" width="200">

2. List view showing the expense cards, search bar, and category filters

    <img src="screenshots/home.png" alt="Alt text" width="200">

3. Category screen were we can add category of our choice

    <img src="screenshots/category.png" alt="Alt text" width="200">
    <img src="screenshots/new_category.png" alt="Alt text" width="200">

4. Form view showing the create expense inputs and validation state

    <img src="screenshots/add_expense.png" alt="Alt text" width="200">

5. Detail or edit view showing a selected expense and update/delete actions

    <img src="screenshots/detail_expense.png" alt="Alt text" width="200">
