// React To-Do App
const { useState, useEffect } = React;

// Individual Task Component
const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText.trim());
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditText(task.text);
        setIsEditing(false);
    };

    return (
        <div className={`task-item d-flex align-items-center ${task.completed ? 'completed' : ''}`}>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="edit-input"
                        onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                        autoFocus
                    />
                    <div className="task-actions">
                        <button onClick={handleSave} className="btn-sm btn-save">
                            <i className="fas fa-check"></i>
                        </button>
                        <button onClick={handleCancel} className="btn-sm btn-cancel">
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <p className={`task-text ${task.completed ? 'completed' : ''}`}>
                        {task.text}
                    </p>
                    <div className="task-actions">
                        <button
                            onClick={() => onToggle(task.id)}
                            className={`btn-sm ${task.completed ? 'btn-complete' : 'btn-complete'}`}
                            title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                        >
                            <i className={`fas ${task.completed ? 'fa-undo' : 'fa-check'}`}></i>
                        </button>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="btn-sm btn-edit"
                            title="Edit task"
                        >
                            <i className="fas fa-edit"></i>
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="btn-sm btn-delete"
                            title="Delete task"
                        >
                            <i className="fas fa-trash"></i>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

// Main App Component
const TodoApp = () => {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');

    // Load tasks from localStorage on component mount
    useEffect(() => {
        const savedTasks = localStorage.getItem('todoTasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Save tasks to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }, [tasks]);

    // Add new task
    const addTask = () => {
        if (inputValue.trim()) {
            const newTask = {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                createdAt: new Date().toISOString()
            };
            setTasks([...tasks, newTask]);
            setInputValue('');
        }
    };

    // Edit task
    const editTask = (id, newText) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, text: newText } : task
        ));
    };

    // Delete task
    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    // Toggle task completion
    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    // Clear all completed tasks
    const clearCompleted = () => {
        setTasks(tasks.filter(task => !task.completed));
    };

    // Statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    return (
        <div className="app-container">
            <h1 className="app-title">
                <i className="fas fa-tasks me-2"></i>
                My Daily Schedule
            </h1>

            {/* Add Task Form */}
            <div className="mb-4">
                <div className="input-group">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addTask()}
                        placeholder="Add a new task..."
                        className="form-control task-input"
                    />
                    <button onClick={addTask} className="btn btn-add">
                        <i className="fas fa-plus me-2"></i>Add Task
                    </button>
                </div>
            </div>

            {/* Task List */}
            <div className="task-list">
                {tasks.length === 0 ? (
                    <div className="empty-state">
                        <i className="fas fa-clipboard-list fa-3x mb-3"></i>
                        <p>No tasks yet. Add one above to get started!</p>
                    </div>
                ) : (
                    tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onEdit={editTask}
                            onDelete={deleteTask}
                            onToggle={toggleTask}
                        />
                    ))
                )}
            </div>

            {/* Statistics and Actions */}
            {totalTasks > 0 && (
                <div className="task-stats">
                    <div className="row text-center">
                        <div className="col-4">
                            <strong>{totalTasks}</strong>
                            <br />
                            <small>Total</small>
                        </div>
                        <div className="col-4">
                            <strong>{pendingTasks}</strong>
                            <br />
                            <small>Pending</small>
                        </div>
                        <div className="col-4">
                            <strong>{completedTasks}</strong>
                            <br />
                            <small>Completed</small>
                        </div>
                    </div>
                    {completedTasks > 0 && (
                        <div className="mt-3">
                            <button
                                onClick={clearCompleted}
                                className="btn btn-outline-danger btn-sm"
                            >
                                <i className="fas fa-trash me-2"></i>
                                Clear Completed
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// Render the app
ReactDOM.render(<TodoApp />, document.getElementById('root'));