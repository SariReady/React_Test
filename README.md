# User Management App – Next.js

A user management application built with Next.js that displays a list of users with real-time search and filtering.

---

## Overview

The application fetches user data from an API and allows instant searching within the list without page reloads.

---

## Implementation

- **Server Components**  
  User data is fetched directly on the server (`page.tsx`), allowing the page to load with data already available.

- **Client Components**  
  The `UserList` component listens to user input and updates the displayed list in real time using `useState`.

- **Components & Types**  
  The codebase is split into small, reusable components (such as `UserCard`) and uses TypeScript to define clear data types and prevent runtime errors.

- **Loading & Error Handling**  
  Built-in Next.js files (`loading.tsx` and `error.tsx`) are used to display clear loading and error states to the user.

---

## Considerations & Decisions

**Filtering the list**  

The consideration was whether to use two state variables (the search text and the users list) without causing double renders.
Using useEffect for filtering results in two renders on every search change: one for updating the input value and another for updating the filtered list.

In the chosen solution, filtering is performed directly during render based on the existing state, without useEffect.
As a result, each search change triggers only a single render, making the solution more efficient, simpler, and more correct.

---

**Improvement**

The Server Component is responsible only for fetching data from the API and handling data logic, while the Client Component manages UI logic such as search and rendering.
This separation results in cleaner, more readable code that is easier to maintain and extend.

---

## Tech Stack
- Next.js
- React
- TypeScript

---

## App URL
http://localhost:3000/users
