import { useState, useRef, useEffect } from 'react';
import './App.css';
import Dashboard from './Dashboard';


function App() {
  // 1. Toggle State
  const [isOn, setIsOn] = useState(false);

  // 2. Counter State (>= 0)
  const [count, setCount] = useState(0);

  // 3. Controlled Input State
  const [inputValue, setInputValue] = useState('');

  // 4. Search Bar State (Uppercase)
  const [searchQuery, setSearchQuery] = useState('');

  // 5. Conditional Rendering State
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // 6. Secret Message State (Checkbox)
  const [showSecret, setShowSecret] = useState(false);

  // 7. Todo List State (Initial 4 tasks)
  const [todos, setTodos] = useState([
    { id: 1, task: 'Learn React' },
    { id: 2, task: 'Build App' },
    { id: 3, task: 'Style App' },
    { id: 4, task: 'Deploy App' },
  ]);

  // New state for adding todos
  const [newTodo, setNewTodo] = useState('');

  // 8. View Navigation State
  const [view, setView] = useState('home');

  // 9. useRef for focus
  const inputRef = useRef<HTMLInputElement>(null);
  const handleFocus = () => {
    inputRef.current?.focus();
  };

  // 10. Auto-focus Form Input on Load
  const formInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (view === 'form') {
      formInputRef.current?.focus();
    }
  }, [view]);

  // Handlers for Counter
  const increment = () => setCount(count + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setCount(0);

  // Handler for Todo Delete
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Handler for Todo Add
  const addTodo = () => {
    if (newTodo.trim() !== '') {
      setTodos([...todos, { id: Date.now(), task: newTodo }]);
      setNewTodo('');
    }
  };

  // Helper for Conditional Rendering (Method 1: If/Else)
  const renderLogoutIfElse = () => {
    if (isLoggedIn) {
      return <button onClick={() => setIsLoggedIn(false)}>Logout (If/Else)</button>;
    }
    return <button onClick={() => setIsLoggedIn(true)}>Login</button>;
  };

  return (
    <div className="container" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <button onClick={() => setView(view === 'home' ? 'form' : 'home')} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer' }}>
        Go to {view === 'home' ? 'Form Page' : 'Home Page'}
      </button>

      {view === 'home' ? (
        <div id="home-view">
          <h1>React Feature Showcase</h1>

          {/* 1. Toggle Switch & BG Change */}
          <section style={{ marginBottom: '30px' }}>
            <h3>1. Toggle Switch</h3>
            <div style={{ backgroundColor: isOn ? '#4CAF50' : '#f44336', padding: '20px', color: 'white', borderRadius: '8px', textAlign: 'center' }}>
              <p>The status is <strong>{isOn ? 'ON' : 'OFF'}</strong></p>
              <button onClick={() => setIsOn(!isOn)} style={{ padding: '8px' }}>Toggle</button>
            </div>
          </section>

          {/* 2. Counter App */}
          <section style={{ marginBottom: '30px' }}>
            <h3>2. Counter App</h3>
            <p>Count: {count}</p>
            <button onClick={increment} style={{ marginRight: '5px' }}>Increment</button>
            <button onClick={decrement} style={{ marginRight: '5px' }}>Decrement</button>
            <button onClick={reset}>Reset</button>
          </section>

          {/* 3. Controlled Input */}
          <section style={{ marginBottom: '30px' }}>
            <h3>3. Controlled Input</h3>
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Type something..." />
            <p>Displayed text: {inputValue}</p>
          </section>

          {/* 4. Search Bar (Uppercase) */}
          <section style={{ marginBottom: '30px' }}>
            <h3>4. Search Bar</h3>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." />
            <br />
            <label>Uppercase Search: <strong>{searchQuery.toUpperCase()}</strong></label>
          </section>

          {/* 5. Conditional Rendering (3 ways) */}
          <section style={{ marginBottom: '30px' }}>
            <h3>5. Conditional Rendering (Logout)</h3>
            <p>Most common in JSX: <strong>Ternary</strong> and <strong>Logical &&</strong></p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* Method 1: If/Else (via helper) */}
              {renderLogoutIfElse()}

              {/* Method 2: Logical && */}
              {isLoggedIn && <button onClick={() => setIsLoggedIn(false)}>Logout (&&)</button>}

              {/* Method 3: Ternary Operator */}
              {isLoggedIn ? <button onClick={() => setIsLoggedIn(false)}>Logout (? :)</button> : <button onClick={() => setIsLoggedIn(true)}>Login</button>}
            </div>
          </section>

          {/* 6. Secret Message (Checkbox) */}
          <section style={{ marginBottom: '30px' }}>
            <h3>6. Secret Message</h3>
            <label>
              <input type="checkbox" checked={showSecret} onChange={(e) => setShowSecret(e.target.checked)} /> Show Secret
            </label>
            {showSecret && <p style={{ color: 'blue', fontWeight: 'bold' }}>This is a secret message! 🤫</p>}
          </section>

          {/* 7 & 8. List Mapping & Todo List */}
          <section style={{ marginBottom: '30px' }}>
            <h3>7 & 8. Todo List (List Mapping)</h3>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Enter new task..."
                style={{ marginRight: '10px' }}
              />
              <button onClick={addTodo}>Add Task</button>
            </div>
            <ul>
              {todos.map((todo) => (
                <li key={todo.id} style={{ marginBottom: '8px' }}>
                  {todo.task} {' '}
                  <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red' }}>Delete</button>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. useRef Focus */}
          <section style={{ marginBottom: '30px' }}>
            <h3>9. useRef Example</h3>
            <input type="text" ref={inputRef} placeholder="Wait for focus..." style={{ marginRight: '10px' }} />
            <button onClick={handleFocus}>Focus Input</button>
          </section>

          {/* 10. Dashboard Integration */}
          <section style={{ marginBottom: '30px' }}>
            <h3>10. Dashboard (Previous Task)</h3>
            <Dashboard />
          </section>
        </div>
      ) : (
        <div id="form-view">
          <h1>Form Page (Auto-focus)</h1>
          <p>The first field below was automatically focused using <code>useEffect</code> and <code>useRef</code>.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
            <input type="text" ref={formInputRef} placeholder="I focus on load!" />
            <input type="email" placeholder="Email" />
            <button type="button" onClick={() => setView('home')}>Submit (Go Back)</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
