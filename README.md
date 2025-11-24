````markdown
# Industrial-Grade React Native App

A scalable, production-ready React Native application built with Expo, TypeScript, and a feature-based architecture.

## 🚀 Tech Stack & Key Libraries

| Category         | Technology                          | Purpose                             |
| ---------------- | ----------------------------------- | ----------------------------------- |
| **Core**         | React Native (Expo SDK 52+)         | Cross-platform framework            |
| **Language**     | TypeScript                          | Static typing & type safety         |
| **Routing**      | Expo Router                         | File-based navigation               |
| **Styling**      | NativeWind v4 (Tailwind CSS)        | Utility-first styling system        |
| **Client State** | Zustand                             | Global client-side state (Auth, UI) |
| **Server State** | TanStack Query (React Query)        | API caching, auto-refetching        |
| **Networking**   | Axios                               | HTTP client with interceptors       |
| **Storage**      | Expo Secure Store                   | Encrypted device storage            |
| **Testing**      | Jest + React Native Testing Library | Unit & Integration testing          |
| **Code Quality** | ESLint + Prettier + Husky           | Linting & formatting enforcement    |

---

## 🛠 Prerequisites

- **Node.js**: v18 or v20 (LTS)
- **Package Manager**: `npm` (or `yarn`/`pnpm` if preferred)
- **Mobile Env**: iOS Simulator (Mac only) or Android Emulator (Android Studio)
- **Watchman**: `brew install watchman` (Mac only)

---

## ⚡ Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd my-industrial-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    Copy the `.env` example (if available) or create a new one:

    ```bash
    cp .env.example .env
    ```

    _Ensure your `.env` contains:_

    ```properties
    EXPO_PUBLIC_API_URL=[https://your-api-url.com](https://your-api-url.com)
    EXPO_PUBLIC_APP_ENV=development
    ```

4.  **Run the project:**
    ```bash
    npm start
    # Press 'i' for iOS, 'a' for Android
    ```

---

## 📂 Project Architecture

We follow a **Feature-Based Architecture**. Code is organized by domain feature rather than technical role.

```text
root/
├── app/                  # Expo Router (Navigation only)
│   ├── _layout.tsx       # Root layout (Providers wrap here)
│   ├── index.tsx         # Home screen
│   └── (auth)/           # Auth group routes
├── src/
│   ├── features/         # 🧠 CORE LOGIC
│   │   ├── auth/         # Feature: Authentication
│   │   │   ├── components/  # Auth-specific UI
│   │   │   ├── hooks/       # Auth-specific logic
│   │   │   └── services/    # Auth API calls
│   │   └── dashboard/    # Feature: Dashboard
│   ├── components/       # Shared/Generic UI (Buttons, Inputs)
│   ├── hooks/            # Global hooks (useOnlineStatus)
│   ├── services/         # Global services (API Client, Logger)
│   │   └── api/          # Axios setup & Interceptors
│   ├── store/            # Global Zustand stores (AuthStore)
│   ├── theme/            # Design tokens
│   └── utils/            # Helper functions (Storage, Dates)
├── __tests__/            # Integration tests
└── global.css            # NativeWind global styles
```
````

---

## 📏 Development Guidelines

### 1\. State Management Rules

- **Server Data:** ALWAYS use `useQuery` or `useMutation` (TanStack Query). Never store API data in Zustand manually.
- **Client Data:** Use **Zustand** for global UI state (Theme, User Session, Sidebar status).
- **Local State:** Use `useState` for simple component-level logic.

### 2\. Styling (NativeWind)

- Use standard Tailwind classes: `className="flex-1 bg-white p-4"`.
- For complex conditionals, use `clsx` or template literals.
- Define custom colors in `tailwind.config.js` to match the design system.

### 3\. Imports

Always use Absolute Imports (`@/`) to avoid relative path hell.

```typescript
// ✅ Good
import { Button } from '@/components/Button';

// ❌ Bad
import { Button } from '../../../components/Button';
```

---

## ✅ Testing & Quality

- **Run Unit Tests:**
  ```bash
  npm run test
  ```
- **Run Linter:**
  ```bash
  npm run lint
  ```
- **Format Code:**
  ```bash
  npm run format
  ```
- **Commit Hooks:** Husky will automatically lint your code before you commit.

---
