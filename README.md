# User Explorer

A modern, responsive React application for exploring user data from JSONPlaceholder API with advanced filtering, sorting, and pagination features.

## Features

- 📋 **User List Display** - View users in a clean, organized table
- 🔍 **Real-time Search** - Filter users by name or username (case-insensitive)
- 🔄 **Flexible Sorting** - Sort by name or city (ascending/descending)
- 📄 **Client-side Pagination** - Navigate through users with 5 per page
- 👁️ **Detailed User View** - Modal popup with comprehensive user information
- ⚡ **Loading States** - Animated spinner during data fetch
- ❌ **Error Handling** - User-friendly error messages
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- ✅ **Unit Tested** - Comprehensive test coverage with Jest and React Testing Library

## How to Run the App

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

3. **Open your browser:**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to that URL

4. **Run tests:**
   ```bash
   npm test
   # or
   yarn test
   ```

5. **Build for production:**
   ```bash
   npm run build
   # or
   yarn build
   ```

## Project Structure

```
src/
 ├── api/
 │    └── users.ts              # API functions for fetching users
 ├── components/
 │    ├── UserList/
 │    │    ├── UserList.tsx     # Table component
 │    │    ├── UserRow.tsx      # Individual row component
 │    │    ├── UserRow.test.tsx # Unit tests for UserRow
 │    │    └── index.ts
 │    ├── UserDetails/
 │    │    └── UserDetails.tsx  # Modal content component
 │    └── UI/
 │         ├── Loader.tsx       # Loading spinner
 │         ├── ErrorMessage.tsx # Error display
 │         ├── SearchBar.tsx    # Search input
 │         ├── SearchBar.test.tsx
 │         ├── SortDropdown.tsx # Sort selector
 │         └── Pagination.tsx   # Pagination controls
 ├── hooks/
 │    └── useUsers.ts           # Custom hook for user data
 ├── types/
 │    └── user.ts               # TypeScript interfaces
 ├── pages/
 │    ├── UserListPage.tsx      # Main page component
 │    └── UserDetailsPage.tsx
 ├── App.tsx
 ├── index.tsx
 └── index.css                  # Global styles
```

## Design Decisions

### Architecture

**Component-Based Structure**
- Organized into logical directories (api, components, hooks, types, pages)
- Promotes reusability and maintainability
- Clear separation of concerns

**Custom Hooks**
- `useUsers` hook encapsulates data fetching logic
- Manages loading, error, and data states
- Makes components cleaner and more focused

**TypeScript**
- Full type safety across the application
- Interfaces matching API response structure
- Reduces runtime errors and improves developer experience

### State Management

**React State + useMemo**
- Used local component state for simplicity
- `useMemo` for efficient filtering and sorting
- No need for Redux/Context as state is localized
- State persists when viewing user details (modal doesn't unmount parent)

### User Experience

**Modal vs Navigation**
- Chose modal for user details to preserve context
- Users can quickly view details and return without losing their place
- Search/sort/pagination state persists when modal opens/closes

**Pagination Design**
- 5 users per page for optimal readability
- Smart ellipsis display (e.g., "1 ... 3 4 5 ... 10")
- Results counter shows "Showing X-Y of Z users"
- Auto-resets to page 1 on new search/sort to avoid confusion

**Loading & Error States**
- Animated spinner provides visual feedback
- Clear error messages help users understand issues
- Loading state shows while fetching from API

### Styling

**CSS-in-CSS Approach**
- Single `index.css` file for simplicity
- CSS classes for styling (no CSS-in-JS libraries)
- Responsive design with mobile-first approach
- Consistent color scheme (green primary, clean whites/grays)

### Testing

**Unit Testing Strategy**
- Focused on UI components (`SearchBar`, `UserRow`)
- Tests user interactions (typing, clicking)
- Validates rendering and prop passing
- Used React Testing Library best practices

## Improvements with More Time

### 1. Enhanced State Management
- **localStorage Persistence** - Save search/sort preferences across sessions
- **URL Query Parameters** - Make search/sort/page bookmarkable (e.g., `?search=leanne&sort=name-asc&page=2`)
- **React Router** - Proper routing for user details page instead of modal

### 2. Advanced Features
- **Multi-field Search** - Search across email, company, city simultaneously
- **Advanced Filters** - Filter by city, company, or multiple criteria
- **Export Functionality** - Download user list as CSV/JSON
- **Favorites System** - Allow users to bookmark/favorite certain users
- **Dark Mode** - Theme toggle for better accessibility

### 3. Performance Optimizations
- **Virtual Scrolling** - For handling larger datasets efficiently
- **Data Caching** - Cache API responses with React Query or SWR
- **Lazy Loading** - Code splitting for faster initial load
- **Debounced Search** - Optimize search performance for large datasets
- **Service Worker** - Offline support with cached data

### 4. Enhanced Testing
- **Integration Tests** - Test complete user flows
- **E2E Tests** - Cypress or Playwright for full app testing
- **API Mocking** - Mock Service Worker for consistent test data
- **Accessibility Tests** - jest-axe for a11y compliance
- **Visual Regression** - Chromatic or Percy for UI consistency

### 5. Accessibility Improvements
- **Keyboard Navigation** - Full keyboard support for all features
- **Screen Reader Labels** - Better ARIA labels and descriptions
- **Focus Management** - Proper focus trapping in modal
- **Skip Links** - Allow skipping to main content
- **Color Contrast** - WCAG AA/AAA compliance

### 6. Developer Experience
- **Storybook** - Component documentation and isolation
- **ESLint + Prettier** - Code quality and formatting
- **Husky + lint-staged** - Pre-commit hooks
- **CI/CD Pipeline** - Automated testing and deployment
- **Docker** - Containerization for consistent environments

### 7. User Experience Enhancements
- **Skeleton Loaders** - Show content placeholder while loading
- **Infinite Scroll** - Alternative to pagination
- **Bulk Actions** - Select multiple users for operations
- **Recent Views** - Show recently viewed user profiles
- **Animations** - Smooth transitions and micro-interactions
- **Toast Notifications** - Non-intrusive feedback messages

### 8. Data Visualization
- **Charts/Graphs** - Visualize user distribution by city
- **Map View** - Show users on a map using geo coordinates
- **Statistics Dashboard** - Overview of user data metrics

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **React Testing Library** - Component testing
- **Jest** - Test runner
- **CSS3** - Styling with animations
- **JSONPlaceholder API** - Mock user data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available for educational purposes.

## Author

Built as a technical assessment demonstrating React, TypeScript, and modern web development practices.
