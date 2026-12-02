# Aplicación Web - Machine Learning
Proyecto y ejemplos prácticos que utilizan ml5.js y p5.js.

## Requisitos
- **Visual Studio Code** (con la extensión **Live Server** para ejecutar el servidor local).
- **Navegador web** moderno (recomendado: Google Chrome).
- **Conexión a Internet** (necesaria para cargar las librerías vía CDN y los modelos).
- **Cámara web** (para los ejemplos de reconocimiento visual con ml5.js / Teachable Machine).

## Tecnologías
- **Frontend:** HTML, CSS, Bootstrap, JavaScript
- **Gráficos y Machine Learning:** p5.js, ml5.js

## Instalación y Ejecución

### 1. Clonar el repositorio (Obligatorio)
1. Descarga el proyecto en tu máquina local y ábrelo en Visual Studio Code:
```bash
git clone https://github.com/mewi08/app-ml.git
```

### 2. Ejecutar los proyectos Web 
1. Abre la carpeta del proyecto en **Visual Studio Code**.
2. Haz clic derecho sobre el archivo `index.html` y selecciona **Open with Live Server**.
3. Concede permisos de acceso a la cámara web en el navegador cuando te lo solicite.

### 3. Solución de problemas HTTP (Opcional)
1. Abre una terminal y obtén tu IP local (`ipconfig` en Windows).
2. Entra en Chrome a `chrome://flags/#unsafely-treat-insecure-origin-as-secure`.
3. Habilita la opción, agrega tu IP con el puerto de Live Server (ej. `http://192.168.1.7:5500`) y reinicia el navegador.

## Advertencias
- Es necesario habilitar el acceso a la cámara para utilizar los modelos.
- La configuración `unsafely-treat-insecure-origin-as-secure` permite utilizar funciones que requieren un contexto seguro en una dirección HTTP local.
- Esta configuración reduce las protecciones de seguridad del navegador. Se recomienda utilizarla únicamente durante el desarrollo y deshabilitarla cuando ya no sea necesaria.
