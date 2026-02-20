# 📝 Code Review: Todolist Application Using React and Fetch - David Martinez

## ✅ Aspectos Positivos

¡Excelente trabajo, David! Tu proyecto demuestra una **sólida comprensión de conceptos avanzados de React y comunicación con APIs**. Este es uno de los proyectos mejor implementados que he revisado.

### 1. **Implementación Perfecta de Fetch API** 🌟

Has implementado correctamente los tres métodos HTTP necesarios:

**GET Request - Cargar tareas:**
```javascript
const loadTasks = async () => {
    try {
        const response = await fetch(`${API_URL}/users/${USER_NAME}`);
        if (response.ok) {
            const data = await response.json();
            setTodos(data.todos);
        } else {
            createUser();
        }
    } catch (error) {
        console.log("Hubo un error cargando las tareas", error);
    }
};
```

**POST Request - Crear tareas:**
```javascript
const response = await fetch(`${API_URL}/todos/${USER_NAME}`, {
    method: "POST",
    body: JSON.stringify(newTask),
    headers: { "Content-Type": "application/json" }
});
```

**DELETE Request - Eliminar tareas:**
```javascript
const response = await fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE"
});
```

**¿Por qué esto es excelente?**
- Demuestras comprensión completa de REST API
- Implementas correctamente headers y body en POST
- Usas template literals para construir URLs dinámicas
- Manejas diferentes métodos HTTP apropiadamente

### 2. **useEffect con Array de Dependencias Correcto** ✅

```javascript
useEffect(() => {
    loadTasks();
}, []); // Array vacío = se ejecuta solo una vez al montar
```

**Aspectos destacados:**
- ✅ Array vacío `[]` evita infinite loops
- ✅ Solo carga los datos una vez cuando el componente se monta
- ✅ Patrón estándar de React para data fetching

**¿Por qué es importante?**
Sin el array vacío, `loadTasks()` se ejecutaría después de cada render, causando un infinite loop de peticiones a la API.

### 3. **Async/Await en Todas las Funciones** 🎯

```javascript
const handleAddTask = async () => { ... }
const deleteTask = async (id) => { ... }
const clearAll = async () => { ... }
```

**Ventajas sobre .then():**
- Código más legible y fácil de seguir
- Manejo de errores más claro con try/catch
- Patrón moderno de JavaScript
- Evita "callback hell"

### 4. **Manejo de Errores Robusto** 💪

Cada función asíncrona tiene su propio try/catch:

```javascript
try {
    const response = await fetch(...);
    if (response.ok) {
        // Operación exitosa
    }
} catch (error) {
    console.log("Error al...", error);
}
```

**Aspectos positivos:**
- ✅ Try/catch en todas las operaciones asíncronas
- ✅ Verifica `response.ok` antes de procesar
- ✅ Maneja caso especial de usuario no existente (404)
- ✅ Console.log para debugging

### 5. **Manejo Inteligente de Usuario No Existente**

```javascript
if (response.ok) {
    const data = await response.json();
    setTodos(data.todos);
} else {
    // Si el usuario no existe, lo intentamos crear una vez
    createUser();
}
```

**¿Por qué esto es inteligente?**
- Detecta automáticamente si el usuario no existe
- Crea el usuario sin intervención manual
- Mejora la experiencia del usuario (UX)
- Evita errores en el primer uso

### 6. **Validación de Input** ✅

```javascript
if (inputValue.trim() === "") return;
```

**Buenas prácticas aplicadas:**
- Usa `trim()` para eliminar espacios en blanco
- Previene tareas vacías en la API
- Validación client-side antes de la petición
- Return temprano para evitar código innecesario

### 7. **Actualización Correcta del Estado**

```javascript
if (response.ok) {
    setInputValue(""); 
    loadTasks(); 
}
```

**Patrón correcto:**
- Limpia el input después de agregar
- Recarga las tareas para sincronizar con la API
- Mantiene UI y backend sincronizados
- Inmutabilidad en actualizaciones de estado

### 8. **Funcionalidad Bonus: Clear All** 🎉

```javascript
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
```

**Aspectos destacados:**
- Itera sobre todas las tareas con for...of
- Await en cada eliminación para garantizar orden
- Recarga después de eliminar todas
- Manejo de errores incluido

### 9. **UI/UX Excelente** 🎨

- ✅ Botón "Agregar" además de Enter
- ✅ Iconos de Font Awesome para delete
- ✅ Contador "X items left"
- ✅ Mensaje cuando no hay tareas
- ✅ Estilos personalizados con CSS
- ✅ Botón "Borrar todo" bien posicionado

### 10. **Constantes Bien Definidas**

```javascript
const USER_NAME = "david_martinez";
const API_URL = "https://playground.4geeks.com/todo";
```

**Buenas prácticas:**
- Constantes en mayúsculas
- Fácil de cambiar si necesitas
- Reutilizables en múltiples lugares
- Código mantenible

---

## 💡 Oportunidades de Mejora

Aunque tu código es excelente, aquí hay algunas mejoras opcionales que llevarían tu proyecto a 100/100:

### 1. Estados de Loading y Error (-3 puntos bonus)

**Oportunidad:**
Actualmente, no hay feedback visual mientras se cargan los datos ni cuando hay errores.

**Problema para el usuario:**
- No sabe si la aplicación está cargando o si falló
- Pantalla en blanco momentáneo puede confundir
- Errores solo en console, no en UI

**Solución sugerida:**

```javascript
const [todos, setTodos] = useState([]);
const [loading, setLoading] = useState(true);  // 👈 Nuevo
const [error, setError] = useState(null);      // 👈 Nuevo

const loadTasks = async () => {
    try {
        setLoading(true);   // 👈 Iniciar loading
        setError(null);     // 👈 Limpiar errores previos
        
        const response = await fetch(`${API_URL}/users/${USER_NAME}`);
        if (response.ok) {
            const data = await response.json();
            setTodos(data.todos);
        } else {
            createUser();
        }
    } catch (error) {
        console.log("Hubo un error cargando las tareas", error);
        setError("No se pudieron cargar las tareas. Intenta de nuevo."); // 👈 Error en UI
    } finally {
        setLoading(false);  // 👈 Terminar loading (siempre)
    }
};
```

**Renderizado condicional en el JSX:**

```javascript
// Al inicio del return, antes del contenido principal
if (loading) {
    return (
        <div className="container mt-5 text-center">
            <div className="spinner-border" role="status">
                <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3">Cargando tareas...</p>
        </div>
    );
}

if (error) {
    return (
        <div className="container mt-5">
            <div className="alert alert-danger" role="alert">
                <h4 className="alert-heading">Error</h4>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={loadTasks}>
                    Reintentar
                </button>
            </div>
        </div>
    );
}

// Resto del JSX normal...
return (
    <div className="container d-flex flex-column align-items-center mt-5">
        {/* Tu código actual */}
    </div>
);
```

**Beneficios:**
- ✅ Mejor experiencia de usuario (UX)
- ✅ Feedback visual durante operaciones asíncronas
- ✅ Manejo profesional de estados de aplicación
- ✅ +8 puntos bonus en la rúbrica

**Conceptos aplicados:**
- Estados asíncronos (loading, error, success)
- Early return pattern
- Finally clause en try/catch
- Spinner de Bootstrap

---

## 🎯 Patrones y Anti-patrones Identificados

### Patrones Positivos Encontrados ✅

#### 1. Fetch API con Async/Await

**Dónde aparece:** Todas las funciones (loadTasks, handleAddTask, deleteTask, clearAll)

**Código:**
```javascript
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
```

**¿Por qué es un patrón positivo?**
- Usa async/await (más legible que .then())
- Try/catch para manejo de errores
- Verifica response.ok antes de procesar
- Headers correctos para JSON
- Actualiza UI después de operación exitosa

**Patrón identificado:** **REST API Client Pattern** - Comunicación correcta con backend

**Conceptos relacionados:**
- Fetch API
- Async/await
- HTTP methods (GET, POST, DELETE)
- Error handling

---

#### 2. useEffect con Dependencias Correctas

**Dónde aparece:** Líneas 80-82

**Código:**
```javascript
useEffect(() => {
    loadTasks();
}, []); // Array vacío = solo una vez al montar
```

**¿Por qué es un patrón positivo?**
- Array vacío `[]` ejecuta el effect solo una vez
- Evita infinite loops
- Patrón estándar para data fetching
- Carga datos al montar el componente

**Patrón identificado:** **Component Lifecycle - Mount Effect**

**Conceptos relacionados:**
- useEffect hook
- Component lifecycle
- Side effects
- Data fetching

---

#### 3. Validación Client-Side

**Dónde aparece:** Línea 36

**Código:**
```javascript
if (inputValue.trim() === "") return;
```

**¿Por qué es un patrón positivo?**
- Valida antes de enviar a la API
- Usa trim() para espacios en blanco
- Early return para código limpio
- Previene requests innecesarios

**Patrón identificado:** **Input Validation Pattern**

**Conceptos relacionados:**
- Client-side validation
- Early return
- String methods (trim)

---

#### 4. Sincronización Estado Local ↔ API

**Dónde aparece:** Líneas 48-49, 61-62, 73-74

**Código:**
```javascript
if (response.ok) {
    setInputValue(""); 
    loadTasks();  // 👈 Recarga para sincronizar
}
```

**¿Por qué es un patrón positivo?**
- Mantiene estado local sincronizado con backend
- Recarga después de cada operación CRUD
- Source of truth es la API, no el state local
- Evita inconsistencias

**Patrón identificado:** **API-Driven State** - La API es la fuente de verdad

**Conceptos relacionados:**
- Single source of truth
- State synchronization
- Optimistic vs Pessimistic UI

---

#### 5. Manejo de Usuario No Existente

**Dónde aparece:** Líneas 17-20

**Código:**
```javascript
if (response.ok) {
    const data = await response.json();
    setTodos(data.todos);
} else {
    // Si el usuario no existe, lo intentamos crear una vez
    createUser();
}
```

**¿Por qué es un patrón positivo?**
- Detecta automáticamente usuario inexistente
- Crea usuario sin intervención manual
- Mejora la experiencia del primer uso
- Maneja códigos de estado HTTP apropiadamente

**Patrón identificado:** **Auto-provisioning Pattern**

**Conceptos relacionados:**
- HTTP status codes
- Error recovery
- User onboarding
- Defensive programming

---

#### 6. Constantes Globales

**Dónde aparece:** Líneas 7-8

**Código:**
```javascript
const USER_NAME = "david_martinez";
const API_URL = "https://playground.4geeks.com/todo";
```

**¿Por qué es un patrón positivo?**
- Evita magic strings dispersos en el código
- Fácil de cambiar desde un solo lugar
- Nomenclatura en mayúsculas indica constante
- Reutilizable en múltiples lugares

**Patrón identificado:** **Configuration Constants**

**Conceptos relacionados:**
- DRY principle
- Configuration management
- Magic numbers/strings

---

### Patrones que Podrían Mejorarse ⚠️

#### 1. Sin Loading State

**Tipo:** Oportunidad de mejora ⚠️

**Dónde aparece:** Todas las funciones asíncronas

**Problema:**
No hay feedback visual durante operaciones asíncronas.

**Impacto en UX:**
- Usuario no sabe si la app está cargando
- Puede pensar que la app no funciona
- Pantalla en blanco momentáneo

**Solución sugerida:**
```javascript
const [loading, setLoading] = useState(true);

const loadTasks = async () => {
    try {
        setLoading(true);
        const response = await fetch(`${API_URL}/users/${USER_NAME}`);
        // ... resto del código
    } catch (error) {
        console.log("Error", error);
    } finally {
        setLoading(false);  // Siempre termina loading
    }
};

// En el JSX
if (loading) return <div>Cargando...</div>;
```

**Beneficios:**
- ✅ Feedback visual inmediato
- ✅ Mejor experiencia de usuario
- ✅ Patrón profesional

---

#### 2. Errores Solo en Console

**Tipo:** Oportunidad de mejora ⚠️

**Dónde aparece:** Bloques catch de todas las funciones

**Código actual:**
```javascript
catch (error) {
    console.log("Hubo un error cargando las tareas", error);
}
```

**Problema:**
El usuario no ve los errores, solo el desarrollador en console.

**Solución sugerida:**
```javascript
const [error, setError] = useState(null);

catch (error) {
    console.error("Error:", error);  // Para debugging
    setError("No se pudo cargar. Intenta de nuevo.");  // Para el usuario
}

// En el JSX
{error && (
    <div className="alert alert-danger">{error}</div>
)}
```

**Beneficios:**
- ✅ Usuario informado de problemas
- ✅ Puede tomar acción (reintentar)
- ✅ Transparencia en errores

---

## 🏗️ Análisis de Arquitectura y Estructura

### 1. Implementación de Fetch API

**Evaluación:** ⭐⭐⭐⭐⭐ (5/5)

#### ✅ Aspectos Técnicos Perfectos:

**GET Request:**
```javascript
const response = await fetch(`${API_URL}/users/${USER_NAME}`);
```
- ✅ Método HTTP correcto
- ✅ URL bien construida con template literals
- ✅ Maneja respuesta con response.json()

**POST Request:**
```javascript
const response = await fetch(`${API_URL}/todos/${USER_NAME}`, {
    method: "POST",
    body: JSON.stringify(newTask),
    headers: { "Content-Type": "application/json" }
});
```
- ✅ Method especificado
- ✅ Body convertido a JSON string
- ✅ Headers correctos para JSON
- ✅ Estructura del objeto newTask apropiada

**DELETE Request:**
```javascript
const response = await fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE"
});
```
- ✅ URL dinámica con ID del todo
- ✅ Method DELETE especificado
- ✅ No requiere body (correcto)

**Conceptos dominados:**
- REST API principles
- HTTP methods
- Request configuration
- JSON serialization
- Dynamic URLs

---

### 2. Manejo de Side Effects con useEffect

**Evaluación:** ⭐⭐⭐⭐⭐ (5/5)

```javascript
useEffect(() => {
    loadTasks();
}, []);
```

**Análisis:**
- ✅ **Array vacío []**: Ejecuta solo una vez al montar
- ✅ **Llama a función async**: loadTasks() es async
- ✅ **No causa infinite loop**: Dependencias correctas
- ✅ **Patrón estándar**: Data fetching on mount

**¿Por qué es perfecto?**

```javascript
// ❌ Sin array: Infinite loop
useEffect(() => {
    loadTasks(); // Se ejecuta en cada render
});

// ❌ Con dependencia problemática
useEffect(() => {
    loadTasks();
}, [todos]); // Se ejecutaría cada vez que todos cambia (loop)

// ✅ Tu implementación: Perfecto
useEffect(() => {
    loadTasks();
}, []); // Solo una vez al montar
```

---

### 3. Async/Await Pattern

**Evaluación:** ⭐⭐⭐⭐⭐ (5/5)

**Todas las funciones asíncronas usan async/await:**
```javascript
const loadTasks = async () => { ... }
const handleAddTask = async () => { ... }
const deleteTask = async (id) => { ... }
const clearAll = async () => { ... }
```

**Comparación con .then():**

```javascript
// ❌ Con .then() (menos legible)
const loadTasks = () => {
    fetch(url)
        .then(response => response.json())
        .then(data => setTodos(data.todos))
        .catch(error => console.log(error));
};

// ✅ Tu código con async/await (más legible)
const loadTasks = async () => {
    try {
        const response = await fetch(url);
        const data = await response.json();
        setTodos(data.todos);
    } catch (error) {
        console.log(error);
    }
};
```

**Ventajas de tu enfoque:**
- ✅ Código más legible (top-to-bottom)
- ✅ Try/catch más natural que .catch()
- ✅ Fácil agregar lógica entre pasos
- ✅ Evita callback hell

---

### 4. Manejo de Errores

**Evaluación:** ⭐⭐⭐⭐☆ (4/5)

#### ✅ Aspectos Positivos:

**Try/Catch en todas las funciones:**
```javascript
try {
    const response = await fetch(...);
    if (response.ok) {
        // Operación exitosa
    }
} catch (error) {
    console.log("Error", error);
}
```

**Verifica response.ok:**
```javascript
if (response.ok) {
    // Procesar respuesta
} else {
    // Manejar error (ej: crear usuario)
}
```

#### ⚠️ Área de Mejora:

**Feedback solo en console:**
Los errores se loggean pero no se muestran al usuario en la UI.

**Mejora sugerida:**
```javascript
const [error, setError] = useState(null);

catch (error) {
    console.error("Details:", error);
    setError("Algo salió mal. Por favor, intenta de nuevo.");
}

// En el JSX
{error && (
    <div className="alert alert-danger alert-dismissible">
        {error}
        <button onClick={() => setError(null)}>×</button>
    </div>
)}
```

---

### 5. Estructura del Código

**Evaluación:** ⭐⭐⭐⭐⭐ (5/5)

#### ✅ Organización Excelente:

```javascript
// 1. Imports
import React, { useState, useEffect } from "react";

// 2. Componente
const TodoList = () => {
    // 3. Estados
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    
    // 4. Constantes
    const USER_NAME = "david_martinez";
    const API_URL = "https://playground.4geeks.com/todo";
    
    // 5. Funciones de API
    const loadTasks = async () => { ... };
    const createUser = async () => { ... };
    const handleAddTask = async () => { ... };
    const deleteTask = async (id) => { ... };
    const clearAll = async () => { ... };
    
    // 6. useEffect
    useEffect(() => { ... }, []);
    
    // 7. JSX
    return ( ... );
};

// 8. Export
export default TodoList;
```

**Aspectos destacados:**
- ✅ Secciones claras y lógicas
- ✅ Estados al inicio
- ✅ Funciones agrupadas por responsabilidad
- ✅ useEffect antes del return
- ✅ JSX limpio y legible

---

### 6. Nombres de Funciones

**Evaluación:** ⭐⭐⭐⭐⭐ (5/5)

**Nomenclatura descriptiva:**
- `loadTasks()` - Carga tareas (GET)
- `handleAddTask()` - Maneja agregar tarea (POST)
- `deleteTask(id)` - Elimina tarea (DELETE)
- `clearAll()` - Limpia todas las tareas
- `createUser()` - Crea usuario nuevo

**¿Por qué son excelentes nombres?**
- ✅ Verbos que describen la acción
- ✅ Siguen convenciones de React (handle* para eventos)
- ✅ Claramente indican qué hacen
- ✅ No son ambiguos

---

## 📊 Evaluación Detallada

### Criterios de Evaluación

| Criterio | Puntos | Obtenido | Comentario |
|----------|--------|----------|------------|
| **Fetch API (GET, POST, DELETE)** | 30 | 30 | ✅ Implementación perfecta de los 3 métodos HTTP |
| **useEffect Hook** | 20 | 20 | ✅ Con array vacío [], sin infinite loops |
| **CRUD Completo** | 20 | 20 | ✅ Create, Read, Delete funcionando perfectamente |
| **Manejo de Errores** | 15 | 15 | ✅ Try/catch, response.ok, maneja usuario inexistente |
| **Código Limpio** | 15 | 15 | ✅ Async/await, nombres descriptivos, sin código sin uso |
| **Bonus: Validaciones** | +3 | +3 | ✅ trim() antes de agregar |
| **Bonus: Enter para agregar** | +2 | +2 | ✅ onKeyDown implementado |
| **Bonus: Contador tareas** | +2 | +2 | ✅ "X items left" |
| **Bonus: Borrar todo** | +3 | +3 | ✅ clearAll() funcional |
| **Bonus: Diseño personalizado** | +2 | +2 | ✅ CSS custom bien aplicado |
| **TOTAL** | **100** | **97** | **✅ APROBADO - EXCELENTE** |

---

### Desglose de Puntos No Obtenidos (-3 puntos bonus)

1. **-5 puntos bonus** - Loading state no implementado
   - **Razón**: No hay spinner o mensaje "Cargando..." mientras se cargan las tareas
   - **Impacto**: Pantalla en blanco momentáneo puede confundir al usuario
   - **Solución**: Agregar `useState` para loading y mostrar spinner

2. **-3 puntos bonus** - Error state no implementado en UI
   - **Razón**: Errores solo se muestran en console, no en la interfaz
   - **Impacto**: Usuario no sabe si algo falló
   - **Solución**: Agregar `useState` para error y mostrar alert

**Nota:** Estos son puntos bonus, el proyecto ya está aprobado con excelencia (97/100).

---

### Cómo Llegar a 100/100

Para alcanzar la nota perfecta, implementa los estados de loading y error:

#### 1. **Agregar Loading State (+5 puntos)**

```javascript
const [loading, setLoading] = useState(true);

const loadTasks = async () => {
    try {
        setLoading(true);
        const response = await fetch(`${API_URL}/users/${USER_NAME}`);
        if (response.ok) {
            const data = await response.json();
            setTodos(data.todos);
        } else {
            createUser();
        }
    } catch (error) {
        console.log("Error", error);
    } finally {
        setLoading(false);
    }
};

// En el JSX, antes del return principal
if (loading) {
    return (
        <div className="container mt-5 text-center">
            <div className="spinner-border" role="status"></div>
            <p className="mt-3">Cargando tareas...</p>
        </div>
    );
}
```

#### 2. **Agregar Error State (+3 puntos)**

```javascript
const [error, setError] = useState(null);

const loadTasks = async () => {
    try {
        setLoading(true);
        setError(null); // Limpiar errores previos
        // ... resto del código
    } catch (error) {
        console.error("Details:", error);
        setError("No se pudieron cargar las tareas. Intenta de nuevo.");
    } finally {
        setLoading(false);
    }
};

// En el JSX, después del loading check
if (error) {
    return (
        <div className="container mt-5">
            <div className="alert alert-danger">
                <h4>Error</h4>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={loadTasks}>
                    Reintentar
                </button>
            </div>
        </div>
    );
}
```

**= 100/100** 🎉

---

## 💡 Sugerencias Adicionales (Opcionales)

Estas sugerencias son **totalmente opcionales** y van más allá de los requisitos. Son conceptos avanzados para explorar:

### 1. Optimistic UI Updates

**Concepto:** Actualizar la UI inmediatamente antes de que la API responda.

```javascript
const handleAddTask = async () => {
    if (inputValue.trim() === "") return;
    
    const newTask = { 
        id: Date.now(), // ID temporal
        label: inputValue.trim(), 
        is_done: false 
    };
    
    // Actualizar UI inmediatamente (optimistic)
    setTodos([...todos, newTask]);
    setInputValue("");
    
    try {
        const response = await fetch(`${API_URL}/todos/${USER_NAME}`, {
            method: "POST",
            body: JSON.stringify(newTask),
            headers: { "Content-Type": "application/json" }
        });
        
        if (!response.ok) {
            // Si falla, revertir el cambio
            setTodos(todos.filter(t => t.id !== newTask.id));
            setError("No se pudo agregar la tarea");
        } else {
            // Recargar para obtener ID real de la API
            loadTasks();
        }
    } catch (error) {
        // Revertir en caso de error
        setTodos(todos.filter(t => t.id !== newTask.id));
        setError("Error de conexión");
    }
};
```

**Beneficios:**
- ✅ UI se siente más rápida
- ✅ Mejor experiencia de usuario
- ✅ Patrón usado en apps profesionales

**Desventajas:**
- ⚠️ Más complejo de implementar
- ⚠️ Necesitas manejar rollbacks
- ⚠️ IDs temporales vs reales

---

### 2. Custom Hook para API Calls

**Concepto:** Extraer la lógica de fetch en un hook reutilizable.

```javascript
// useApi.js
const useApi = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const request = async (options = {}) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(url, options);
            if (!response.ok) throw new Error('Request failed');
            const result = await response.json();
            setData(result);
            return result;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };
    
    return { data, loading, error, request };
};

// En tu componente
const { data: todos, loading, error, request } = useApi(`${API_URL}/users/${USER_NAME}`);

useEffect(() => {
    request();
}, []);
```

**Beneficios:**
- ✅ Lógica reutilizable
- ✅ Separación de concerns
- ✅ Más fácil de testear

---

### 3. Update (PUT/PATCH) para Editar Tareas

**Concepto:** Permitir editar el texto de una tarea existente.

```javascript
const [editingId, setEditingId] = useState(null);
const [editValue, setEditValue] = useState("");

const startEdit = (task) => {
    setEditingId(task.id);
    setEditValue(task.label);
};

const updateTask = async (id) => {
    try {
        const response = await fetch(`${API_URL}/todos/${id}`, {
            method: "PUT",
            body: JSON.stringify({ label: editValue, is_done: false }),
            headers: { "Content-Type": "application/json" }
        });
        
        if (response.ok) {
            setEditingId(null);
            loadTasks();
        }
    } catch (error) {
        console.error("Error al actualizar", error);
    }
};

// En el JSX
{editingId === task.id ? (
    <input 
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && updateTask(task.id)}
    />
) : (
    <span onDoubleClick={() => startEdit(task)}>{task.label}</span>
)}
```

---

### 4. Checkbox para Marcar Como Completado

```javascript
const toggleComplete = async (task) => {
    try {
        await fetch(`${API_URL}/todos/${task.id}`, {
            method: "PUT",
            body: JSON.stringify({ ...task, is_done: !task.is_done }),
            headers: { "Content-Type": "application/json" }
        });
        loadTasks();
    } catch (error) {
        console.error(error);
    }
};

// En el JSX
<input 
    type="checkbox"
    checked={task.is_done}
    onChange={() => toggleComplete(task)}
/>
<span className={task.is_done ? "text-decoration-line-through" : ""}>
    {task.label}
</span>
```

---

### 5. Filtros (All, Active, Completed)

```javascript
const [filter, setFilter] = useState("all"); // "all", "active", "completed"

const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.is_done;
    if (filter === "completed") return todo.is_done;
    return true; // "all"
});

// En el JSX
<div className="btn-group">
    <button onClick={() => setFilter("all")}>All</button>
    <button onClick={() => setFilter("active")}>Active</button>
    <button onClick={() => setFilter("completed")}>Completed</button>
</div>

{filteredTodos.map(todo => ...)}
```

---

## 📚 Recursos Recomendados

Para profundizar en los conceptos de este proyecto:

### React y Hooks
- [React Docs - useEffect](https://react.dev/reference/react/useEffect)
- [React Docs - useState](https://react.dev/reference/react/useState)
- [A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/)

### Fetch API y HTTP
- [Fetch API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [HTTP Status Codes](https://httpstatuses.com/)

### Async JavaScript
- [Async/Await - JavaScript.info](https://javascript.info/async-await)
- [Promises - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

### REST API Best Practices
- [REST API Tutorial](https://restfulapi.net/)
- [HTTP API Design Guide](https://github.com/interagent/http-api-design)

---

## 🎉 Conclusión

**¡Felicitaciones, David!** 

Tu proyecto es **EXCELENTE** y demuestra:
- ✅ **Dominio completo de Fetch API** (GET, POST, DELETE)
- ✅ **Comprensión profunda de useEffect** y side effects
- ✅ **Async/await implementado perfectamente** en todas las funciones
- ✅ **Manejo robusto de errores** con try/catch
- ✅ **Código limpio y bien organizado** con nombres descriptivos
- ✅ **Sincronización correcta** entre estado local y API
- ✅ **Funcionalidades bonus** que mejoran la UX

**Calificación: 97/100 - APROBADO CON EXCELENCIA** ✅

Este es uno de los mejores proyectos de TodoList con Fetch que he revisado. Solo le faltan loading y error states en la UI para ser perfecto, pero esos son puntos bonus opcionales.

**Fortalezas principales:**
1. Implementación técnica impecable
2. Código profesional y mantenible
3. Manejo de casos edge (usuario inexistente)
4. Funcionalidades extra bien implementadas

**Próximos pasos:**
- Implementa loading/error states para llegar a 100/100
- Explora conceptos avanzados (optimistic UI, custom hooks)
- Aplica estos patrones en proyectos más complejos

**¡Sigue así, vas por excelente camino!** 🚀

---

**Revisión realizada por:** Erwin Aguero  
**Fecha:** Febrero 2026  
**Proyecto:** Todolist Application Using React and Fetch
