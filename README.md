# 🧮 Calculadora Científica
> Calculadora web programada con **HTML**, **CSS** y **JavaScript**

## ✨ Funciones
- ➕ Suma, resta, multiplicación y división
- √ Raíz cuadrada y potencias
- 🔢 Paréntesis y decimales
- ⚠️ Mensaje de error en operaciones inválidas

## 🧱 HTML: estructura
| 🔹 Componente | 📝 Función |
|---|---|
| `<head>` | Configuración, título y enlace al CSS |
| `div.calculator` | Contenedor principal |
| `input.display` | Pantalla de resultados |
| `div.buttons` | Agrupa los botones |
| `0` a `9` y `.` | Ingresan números y decimales |
| `+` `-` `*` `÷` | Ingresan operadores |
| `√` `^` `(` `)` | Raíz, potencia y agrupación |
| `C` | Limpia la pantalla |
| `=` | Calcula el resultado |
| `<script>` | Conecta el JavaScript |

## 🎨 CSS: diseño
| 🔹 Selector | 📝 Función |
|---|---|
| `*` | Ajusta el tamaño con `box-sizing` |
| `.calculator` | Caja centrada, gris y con bordes redondeados |
| `.display` | Pantalla en azul claro |
| `.buttons` | Cuadrícula de 4 columnas con espaciado |
| `.buttons button` | Botones blancos con borde negro |
| `.buttons button:hover` | Gris al pasar el cursor |
| `.buttons .equals` | El botón `=` ocupa toda la fila |

## ⚙️ JavaScript: lógica
| 🔹 Componente | 📝 Función |
|---|---|
| `displayValue` | Guarda la expresión |
| `appendChar()` | Agrega un carácter |
| `clearDisplay()` | Borra todo |
| `calculate()` | Convierte `sqrt` y `^`, calcula y controla errores |
| `updateDisplay()` | Muestra el valor en pantalla |

## 🧪 Pruebas de la lógica (Node.js)
| Prueba | Esperado | Obtenido | Estado |
|---|---|---|---|
| `7+8*2` | `23` | `23` | ✅ |
| `sqrt(9)` | `3` | `3` | ✅ |
| `2^3` | `8` | `8` | ✅ |
| `5/0` | `Error` | `Error` | ✅ |

## 🔄 Flujo
**Clic** ➜ `appendChar()` ➜ `updateDisplay()` ➜ **=** ➜ `calculate()` ➜ **Resultado**

## 🚀 Próximas mejoras
- Soporte para teclado
- Funciones trigonométricas y logaritmos
