import React, { useState, useEffect } from "react";

const TodoList = () => {
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    
    const USER_NAME = "david_martinez";
    const API_URL = "https://playground.4geeks.com/todo";

    // Función para obtener tareas
    const loadTasks = async () => {
        try {
            const response = await fetch(`${API_URL}/users/${USER_NAME}`);
            if (response.ok) {
                const data = await response.json();
                setTodos(data.todos);
            } else {
                // Si el usuario no existe, lo intentamos crear una vez
                createUser();
            }
        } catch (error) {
            console.log("Hubo un error cargando las tareas", error);
        }
    };

    const createUser = async () => {
        try {
            await fetch(`${API_URL}/users/${USER_NAME}`, { method: "POST" });
            loadTasks();
        } catch (error) {
            console.log("No se pudo crear el usuario", error);
        }
    };

    const handleAddTask = async () => {
        if (inputValue.trim() === "") return;

        const newTask = { label: inputValue.trim(), is_done: false };
        
        try {
            const response = await fetch(`${API_URL}/todos/${USER_NAME}`, {
                method: "POST",
                body: JSON.stringify(newTask),
                headers: { "Content-Type": "application/json" }
            });

            if (response.ok) {
                setInputValue(""); 
                loadTasks(); 
            }
        } catch (error) {
            console.log("Error al añadir tarea", error);
        }
    };

    const deleteTask = async (id) => {
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                loadTasks();
            }
        } catch (error) {
            console.log("Error al eliminar", error);
        }
    };

    const clearAll = async () => {
        try {
            for (let task of todos) {
                await fetch(`${API_URL}/todos/${task.id}`, { method: "DELETE" });
            }
            loadTasks();
        } catch (error) {
            console.log("Error al limpiar todo", error);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return (
      
        <div className="container d-flex flex-column align-items-center mt-5">
            <h1>Todolist + fetch</h1>
            
            <div className="todo-app shadow-lg w-100" style={{ maxWidth: "600px" }}>
                <div className="d-flex border-bottom border-secondary">
                    <input
                        type="text"
                        className="form-control form-control-dark shadow-none"
                        placeholder="Que tenemos pendiente ?"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
                    />
                    <button className="btn btn-primary px-4 rounded-0" onClick={handleAddTask}>
                        Agregar
                    </button>
                </div>
                
                <ul className="list-group list-group-flush">
                    {todos.length === 0 ? (
                        <li className="list-group-item text-center text-muted p-4">
                            No hay tareas pendientes
                        </li>
                    ) : (
                        todos.map((t) => (
                            <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center p-3">
                                <span>{t.label}</span>
                                <i className="fas fa-times text-danger delete-icon" 
                                style={{cursor: "pointer", fontSize: "1.2rem"}} 
                                onClick={() => deleteTask(t.id)}></i>
                            </li>
                        ))
                    )}
                </ul>

                <div className="footer p-3 d-flex justify-content-between align-items-center">
                    <span>{todos.length} items left</span>
                    <button className="btn-clear-all" onClick={clearAll}>
                        <i className="fas fa-trash-alt me-2"></i>
                        Borrar todo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TodoList;