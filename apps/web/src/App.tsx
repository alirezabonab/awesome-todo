import { CheckCircle2, Circle, Loader2, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';

type Todo = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4001/api';

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remainingCount = useMemo(() => todos.filter((todo) => !todo.completed).length, [todos]);

  async function loadTodos() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/todos`);
      const data = await readJson<Todo[]>(response);
      setTodos(data);
    } catch {
      setError('Could not reach the API. Is the backend running on port 4001?');
    } finally {
      setIsLoading(false);
    }
  }

  async function createTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/todos`, {
        body: JSON.stringify({
          description: description.trim() || undefined,
          title: title.trim(),
        }),
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
      });

      const createdTodo = await readJson<Todo>(response);
      setTodos((current) => [createdTodo, ...current]);
      setTitle('');
      setDescription('');
    } catch {
      setError('The todo could not be created.');
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleTodo(todo: Todo) {
    setError(null);

    try {
      const response = await fetch(`${API_URL}/todos/${todo.id}`, {
        body: JSON.stringify({ completed: !todo.completed }),
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'PATCH',
      });
      const updatedTodo = await readJson<Todo>(response);

      setTodos((current) => current.map((item) => (item.id === updatedTodo.id ? updatedTodo : item)));
    } catch {
      setError('The todo could not be updated.');
    }
  }

  async function deleteTodo(todo: Todo) {
    setError(null);

    try {
      const response = await fetch(`${API_URL}/todos/${todo.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setTodos((current) => current.filter((item) => item.id !== todo.id));
    } catch {
      setError('The todo could not be deleted.');
    }
  }

  useEffect(() => {
    void loadTodos();
  }, []);

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Codex demo workspace</p>
          <h1>Awesome Todo</h1>
          <p className="subtitle">
            A tiny full-stack app with a NestJS API, DTO validation, Swagger docs, and a React UI.
          </p>
        </div>
        <div className="summary" aria-label="Todo summary">
          <span>{todos.length}</span>
          <p>{remainingCount} open</p>
        </div>
      </section>

      <section className="workspace">
        <form className="todo-form" onSubmit={createTodo}>
          <label>
            <span>Task</span>
            <input
              maxLength={120}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Show Codex a practical change"
              value={title}
            />
          </label>

          <label>
            <span>Notes</span>
            <textarea
              maxLength={500}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Optional context for the task"
              value={description}
            />
          </label>

          <button className="primary-button" disabled={isSaving || !title.trim()} type="submit">
            {isSaving ? <Loader2 className="spin" size={18} /> : <Plus size={18} />}
            Add todo
          </button>
        </form>

        <div className="todo-panel">
          <div className="panel-header">
            <div>
              <h2>Todos</h2>
              <p>{remainingCount === 0 ? 'Everything is complete.' : `${remainingCount} still open.`}</p>
            </div>
            <button className="icon-button" onClick={loadTodos} type="button" title="Refresh todos">
              <RefreshCw size={18} />
            </button>
          </div>

          {error ? <p className="error-message">{error}</p> : null}

          {isLoading ? (
            <div className="loading-state">
              <Loader2 className="spin" size={24} />
              Loading todos
            </div>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li className={todo.completed ? 'todo-item completed' : 'todo-item'} key={todo.id}>
                  <button
                    className="status-button"
                    onClick={() => void toggleTodo(todo)}
                    type="button"
                    title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {todo.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>

                  <div className="todo-copy">
                    <strong>{todo.title}</strong>
                    {todo.description ? <span>{todo.description}</span> : null}
                  </div>

                  <button
                    className="danger-button"
                    onClick={() => void deleteTodo(todo)}
                    type="button"
                    title="Delete todo"
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}

              {todos.length === 0 ? <li className="empty-state">No todos yet.</li> : null}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
