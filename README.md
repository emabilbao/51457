# Analizador Sintáctico - Legajo 51457

## Descripción

Este proyecto implementa un analizador léxico y sintáctico utilizando ANTLR4 y Node.js.

El analizador reconoce expresiones con formato CRON simplificado, permitiendo interpretar campos de tiempo mediante:

- valores numéricos
- rangos
- listas
- wildcards (`*`)
- steps (`*/5`)

El proyecto realiza:

- análisis léxico
- análisis sintáctico
- generación de tabla de tokens
- visualización del árbol sintáctico
- traducción básica a JavaScript

---

# Tecnologías utilizadas

- Node.js
- JavaScript
- ANTLR4

---

# Instalación

Clonar el repositorio:

```bash
git clone https://github.com/emabilbao/51457.git
```

Ingresar a la carpeta del proyecto:

```bash
cd 51457
```

---

# Requisitos previos

Antes de ejecutar el proyecto se debe tener instalado:

## 1. Node.js

Verificar instalación:

```bash
node -v
```

---

## 2. Java

Verificar instalación:

```bash
java -version
```

---

# Instalación de dependencias

Abrir una terminal dentro de la carpeta del proyecto y ejecutar:

```bash
npm install
```

Este comando instalará todas las dependencias necesarias.

---

# Generación del Parser y Lexer

Para generar automáticamente los archivos del analizador ejecutar:

```bash
java -jar antlr-4.13.2-complete.jar -Dlanguage=JavaScript Analizador.g4 -o generated
```

Luego de ejecutar el comando se generarán automáticamente los archivos dentro de la carpeta:

```text
generated/
```

---

# Estructura del proyecto

```text
Analizador/
│
├── generated/
│
├── inputs/
│   ├── valido1.txt
│   ├── valido2.txt
│   ├── invalido1.txt
│   └── invalido2.txt
│
├── Analizador.g4
├── gramatica.txt
├── index.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

# Ejecución del proyecto

## Paso 1

Abrir una terminal dentro de la carpeta del proyecto.

---

## Paso 2

Ejecutar un ejemplo válido:

```bash
node index.js inputs/valido1.txt
```

Salida esperada:

```text
Entrada válida.
```

---

## Paso 3

Ejecutar un ejemplo inválido:

```bash
node index.js inputs/invalido1.txt
```

Salida esperada:

```text
La entrada contiene errores sintácticos.
```

---

# Archivos de prueba incluidos

## Entradas válidas

### valido1.txt

```text
15 8-10,14-16 */5 6-9 1-3
```

---

### valido2.txt

```text
* * * * *
```

---

## Entradas inválidas

### invalido1.txt

```text
15 8--10 */5 6-9 1-3
```

---

### invalido2.txt

```text
15 */ 6-9 1-3
```

---

# Funcionalidades implementadas

El programa realiza:

- reconocimiento de tokens
- validación sintáctica
- generación de árbol sintáctico
- traducción básica a JavaScript

---

# Notas

- El proyecto utiliza ANTLR4 para la generación automática del lexer y parser.
- Los archivos generados automáticamente se almacenan dentro de la carpeta `generated`.
- El proyecto fue desarrollado utilizando módulos ES de JavaScript (`type: module`).
- La traducción a JavaScript genera un objeto representando la expresión CRON interpretada.
