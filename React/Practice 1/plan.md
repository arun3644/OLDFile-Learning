# React & Redux Learning Plan

## 🗓️ Day 1 – React Fundamentals

### Core Concepts
- **JSX** → Embedding HTML in JavaScript
  - JSX syntax and compilation
  - Expressions in JSX
  - JSX attributes and children
  - Comments in JSX

- **Components** → Functional vs Class Components
  - Functional components (preferred modern approach)
  - Class components (legacy, still used)
  - Component composition and reusability
  - Component naming conventions
  - Pure components

- **Props** → Passing data between components
  - Prop types and PropTypes validation
  - Default props
  - Prop drilling (passing through multiple levels)
  - Children prop
  - Spread operator with props
  - Immutability of props

- **State** → Local state management
  - State vs Props differences
  - Mutable state behavior
  - State initialization
  - When to use state

- **Events** → Handling clicks, inputs, etc.
  - Event handlers (onClick, onChange, onSubmit, etc.)
  - Synthetic events
  - Event delegation
  - Event bubbling and capturing
  - preventDefault and stopPropagation
  - This binding in class components
  - Arrow functions in event handlers

- **Lists & Keys** → Rendering arrays efficiently
  - map() for rendering lists
  - Keys importance in lists
  - Key selection best practices
  - Index as key (anti-pattern)
  - Lists with unique identifiers

- **Conditional Rendering** → Show/hide UI based on state
  - if/else statements
  - Ternary operators
  - Logical && operator
  - Switch statements
  - Element variables
  - Conditional component rendering

- **Styling** → CSS, inline styles, CSS modules, styled-components
  - Inline styles in React
  - CSS classes and className
  - CSS Modules
  - CSS-in-JS libraries (styled-components, Emotion)
  - CSS preprocessors (SASS, LESS)
  - Tailwind CSS integration
  - Dynamic styling based on state

---

## 🗓️ Day 2 – React Hooks & Advanced Features

### React Hooks (16.8+)
- **useState** → Managing local state
  - State setter functions
  - Multiple state variables
  - State updates with callbacks
  - State batching

- **useEffect** → Side effects and lifecycle
  - Effect dependencies
  - Cleanup functions
  - Empty dependency array
  - Multiple useEffect calls
  - Effect timing and order
  - Optimizing effect performance

- **useContext** → Consuming context values
  - Context creation with createContext
  - Provider components
  - useContext hook usage
  - Context consumer pattern (legacy)
  - Multiple contexts

- **useReducer** → Complex state logic
  - Reducer function pattern
  - Dispatch actions
  - State initialization
  - useReducer vs useState
  - Multiple useReducer hooks

- **useRef** → Accessing DOM nodes directly
  - useRef for DOM access
  - useRef for persisting values
  - useRef vs state
  - Forward refs (forwardRef)

- **useMemo** → Memoizing expensive computations
  - Performance optimization
  - useMemo dependencies
  - When to use useMemo
  - Memoizing objects and arrays

- **useCallback** → Memoizing functions
  - Function identity stability
  - useCallback dependencies
  - useCallback with useRef
  - Performance benefits

- **useLayoutEffect** → Synchronous effects
  - Difference from useEffect
  - Use cases for useLayoutEffect
  - DOM measurement and mutations
  - Performance considerations

- **useId** → Unique identifiers
  - Generating unique IDs
  - SSR compatibility
  - Accessibility with useId

### Custom Hooks
- Creating custom hooks
- Hook composition
- Custom hook patterns
- Testing custom hooks
- Sharing hook logic
- Separating concerns with hooks

### Forms in React
- **Controlled Components** → React state drives input
  - Form input binding
  - Textarea and select elements
  - Multiple input handling
  - Form submission

- **Uncontrolled Components** → DOM drives state
  - useRef for form values
  - Default values
  - File input handling
  - When to use uncontrolled components

- Form libraries (Formik, React Hook Form)
- Form validation
- Error handling in forms
- Form state management

### Advanced React Features
- **Context API** → Lightweight global state
  - Context creation
  - Provider/Consumer pattern
  - useContext hook
  - Multiple contexts
  - Context performance optimization
  - Avoiding unnecessary re-renders

- **React Router** → Navigation and routing
  - BrowserRouter, HashRouter
  - Route component
  - Link vs NavLink
  - useNavigate hook
  - useParams for URL parameters
  - useLocation hook
  - Dynamic route matching
  - Route parameters and query strings
  - Nested routes
  - Lazy loading routes (React.lazy)
  - Protected/private routes
  - Redirect and navigation

- **Error Boundaries** → Catching render errors
  - Class component error boundaries
  - componentDidCatch lifecycle
  - Error fallback UI
  - Error logging
  - Limitations of error boundaries

- **Portals** → Rendering outside parent DOM
  - ReactDOM.createPortal
  - Use cases (modals, tooltips, dropdowns)
  - Event bubbling with portals
  - Styling portal content

- **Fragments** → Grouping children without wrapper
  - <> </>syntax
  - <Fragment> component
  - Keys with fragments
  - Use cases for fragments

- **Lazy Loading & Code Splitting**
  - React.lazy()
  - Suspense component
  - Fallback UI
  - Error handling with lazy loading
  - Dynamic imports

---

## 🗓️ Day 3 – Redux Core Concepts

### Redux Fundamentals
- **Redux Basics** → Store, Actions, Reducers
  - Redux flow (Action → Dispatcher → Reducer → Store)
  - One-way data flow
  - Immutability principle
  - Pure functions
  - Store architecture

- **Store** → Single source of truth
  - Creating a Redux store
  - Store structure
  - getState() method
  - subscribe() for store updates
  - Persisting store state

- **Actions** → Events describing what happened
  - Action objects
  - Action types (constants)
  - Action creators
  - Action payloads
  - Action naming conventions

- **Reducers** → Pure functions transforming state
  - Reducer syntax
  - Initial state
  - Handling multiple action types
  - Immutable state updates
  - Combining multiple reducers
  - Reducer composition

- **Redux Toolkit** → Modern Redux development
  - createSlice for creating reducers
  - createAction simplification
  - Immer integration (immutable updates)
  - configureStore setup
  - Built-in Redux DevTools support
  - Async thunks (createAsyncThunk)

### Integration with React
- **Provider** → Connecting Redux to React
  - Redux Provider component
  - Store prop
  - App-level setup

- **useSelector** → Reading Redux state
  - Selector functions
  - Selector memoization
  - Equality checks
  - Multiple useSelector calls
  - Structural sharing

- **useDispatch** → Sending actions
  - Dispatch function
  - Dispatch with payloads
  - Dispatching multiple actions
  - Dispatch in event handlers
  - Dispatch in useEffect

- **Selectors** → Efficient state access
  - Selector functions pattern
  - createSelector (reselect)
  - Selector performance
  - Selector composition
  - Parameterized selectors

### Advanced Redux
- **Middleware** → Intercepting actions
  - Middleware concept and structure
  - Redux middleware chain
  - thunk middleware for async actions
  - Custom middleware
  - logger middleware
  - Middleware use cases

- **Async Actions** → Handling API calls
  - createAsyncThunk in Redux Toolkit
  - Pending/fulfilled/rejected states
  - Extra reducers
  - Error handling
  - Loading states
  - Request cancellation

- **Immutable Updates** → Ensuring pure reducer logic
  - Spread operator for objects and arrays
  - Array methods (concat, filter, map)
  - Avoiding mutations
  - Nested state updates
  - Immer library integration

- **DevTools** → Debugging state changes
  - Redux DevTools browser extension
  - Time travel debugging
  - Action history
  - State snapshots
  - Dispatch actions from DevTools
  - Persisting state

---

## 🗓️ Day 4 – Advanced Redux & Real-World Patterns

### Advanced Redux Patterns
- **Normalized State** → Efficient data structures
  - Flat state shape
  - Entity relationships
  - Avoiding deeply nested state
  - Normalization libraries
  - Denormalization for components

- **Avoiding Prop Drilling** → State management solutions
  - Redux as prop drilling solution
  - Context API alternative
  - Component composition
  - Render props pattern
  - Higher-order components (HOCs)

- **Redux Middleware Advanced**
  - Custom middleware creation
  - Middleware composition
  - Async middleware (redux-thunk)
  - redux-saga alternative
  - Error handling in middleware
  - Logging and analytics middleware

- **RTK Query** → Data fetching with Redux Toolkit
  - createApi setup
  - Endpoint definition (queries and mutations)
  - Hooks generation (useQuery, useMutation)
  - Caching mechanisms
  - Cache invalidation
  - Optimistic updates
  - Request deduplication
  - Polling and refetching
  - Error handling
  - Loading states

### Performance Optimization
- **Memoization Strategies**
  - React.memo for component memoization
  - useMemo for expensive computations
  - useCallback for function memoization
  - Selector memoization with reselect
  - When to memoize (trade-offs)

- **Reducer Splitting** → Splitting large reducers
  - combineReducers pattern
  - Module-based structure
  - Slice-based architecture
  - Code splitting with Redux

- **Selector Optimization**
  - Reusable selectors
  - Selector factories
  - Normalized selectors
  - Avoiding unnecessary re-renders

- **Bundle Size Optimization**
  - Tree shaking
  - Code splitting strategies
  - Lazy loading reducers
  - Redux DevTools conditional loading

### Real-World Patterns
- **Authentication with Redux**
  - Auth state slice
  - Login/logout actions
  - Protected routes
  - Token storage
  - Permission-based rendering

- **Pagination & Filtering**
  - Storing UI state (page, filter, sort)
  - Selectors for filtered data
  - Query parameters sync
  - Caching pagination data

- **Form State Management**
  - Form state in Redux
  - Undo/redo functionality
  - Form dirty state tracking
  - Multi-step forms

- **Error Handling & Notifications**
  - Error slice in Redux
  - Global error handling
  - Toast notifications
  - Error logging and reporting

- **Modal & Dialog Management**
  - Modal state in Redux
  - Multiple modals
  - Modal data payload
  - Modal animations

### Testing Redux
- **Unit Testing Reducers**
  - Testing pure reducer functions
  - Action testing
  - Initial state testing

- **Testing Selectors**
  - Selector testing
  - Selector composition testing

- **Testing Components with Redux**
  - Testing with mock store
  - Testing useSelector hooks
  - Testing useDispatch hooks
  - Integration testing

- **Testing Async Actions**
  - Testing createAsyncThunk
  - Mocking API calls
  - Testing pending/fulfilled/rejected states

### Alternative State Management
- **Context API** → Lightweight alternative to Redux
  - When to use Context vs Redux
  - Context performance considerations
  - useReducer with Context combination

- **Zustand** → Lightweight state library
  - Store creation
  - Hooks pattern
  - Middleware support
  - Performance benefits

- **Recoil** → Atom-based state management
  - Atoms and selectors
  - Async selectors
  - Family atoms

- **MobX** → Reactive state management
  - Observable state
  - Computed values
  - Reactions
  - Decorators pattern

---

## 🗓️ Day 5 – Project: Complete Todo App with Redux

### Project Requirements
**Build a Todo Application with:**

#### Features
1. **Add Todo** → Create new tasks (Redux action + reducer)
2. **List Todos** → Display all tasks (useSelector)
3. **Update Todo** → Edit task title (async action with API call)
4. **Delete Todo** → Remove tasks (API integration)
5. **Mark Complete** → Toggle task completion status
6. **Filter Todos** → By status (All, Active, Completed)
7. **Search Todos** → Find tasks by keyword
8. **Sort Todos** → By date, priority, completion status
9. **Pagination** → Display todos with pagination
10. **Persist State** → Save todos to localStorage

#### Technical Implementation
- **State Structure**
  ```
  {
    todos: {
      byId: { id: todo },
      allIds: [id1, id2],
      loading: false,
      error: null,
      filter: 'ALL',
      searchQuery: '',
      sortBy: 'date'
    }
  }
  ```

- **Redux Toolkit Slice**
  - Actions: add, update, delete, setFilter, setSearch, setSortBy
  - Async thunks: fetchTodos, addTodo, updateTodo, deleteTodo
  - Extra reducers for async states

- **RTK Query Integration** (Alternative approach)
  - API endpoints for todos
  - Auto-caching
  - Optimistic updates
  - Error handling

- **Selectors**
  - selectAllTodos
  - selectTodoById
  - selectFilteredTodos (with filter + search)
  - selectTodoStats (total, completed, pending)
  - selectPaginatedTodos

- **Components**
  - TodoList (main container)
  - TodoItem (individual todo, reusable Card component)
  - TodoForm (add new todo)
  - FilterBar (filter options)
  - SearchBar (search todos)
  - SortDropdown (sort options)
  - Pagination (page controls)
  - TodoStats (count display)

- **Performance Optimizations**
  - Memoized selectors with reselect
  - React.memo for TodoItem component
  - useCallback for event handlers
  - useSelector optimization to prevent unnecessary re-renders

- **Error Handling**
  - Try-catch in async thunks
  - Error display UI
  - Toast notifications
  - Fallback UI

- **Testing**
  - Test reducers
  - Test selectors
  - Test async thunks
  - Test components with Redux

- **Styling**
  - Use existing Button and Card components
  - Responsive design
  - Dark mode support (bonus)
  - Loading skeletons

#### API Integration
```javascript
// Mock API endpoints (can use JSONPlaceholder or local server)
GET /api/todos - Fetch all todos
POST /api/todos - Create new todo
PUT /api/todos/:id - Update todo
DELETE /api/todos/:id - Delete todo
```

#### Project Structure
```
src/
├── components/
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   ├── TodoForm.jsx
│   ├── FilterBar.jsx
│   ├── SearchBar.jsx
│   └── TodoStats.jsx
├── store/
│   ├── slices/
│   │   └── todoSlice.js
│   ├── selectors/
│   │   └── todoSelectors.js
│   └── store.js
├── services/
│   └── todoService.js
├── hooks/
│   └── useTodos.js
└── pages/
    └── TodoApp.jsx
```

#### Deliverables
- ✅ Fully functional todo app
- ✅ Redux store with async thunks
- ✅ RTK Query example (bonus)
- ✅ Optimized selectors
- ✅ Unit tests
- ✅ Component tests
- ✅ Error handling
- ✅ Responsive UI

---

## Summary: Topics Covered

### React (Day 1-2)
- JSX, Components, Props, State
- Events, Lists, Conditional Rendering, Styling
- All Hooks (useState, useEffect, useContext, useReducer, useRef, useMemo, useCallback, useLayoutEffect, useId)
- Custom Hooks, Forms, Context API, React Router
- Error Boundaries, Portals, Fragments, Lazy Loading

### Redux (Day 3-5)
- Store, Actions, Reducers, Redux Toolkit
- useSelector, useDispatch, Selectors, Middleware
- Async Actions, Thunks, Immutable Updates
- DevTools, RTK Query, Normalized State
- Performance Optimization, Testing, Alternative Libraries
- Real-world patterns and complete project implementation