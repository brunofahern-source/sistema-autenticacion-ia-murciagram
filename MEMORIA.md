# Memoria del Proyecto: Sistema de Registro y Autenticación Web con Inteligencia Artificial

**Autoría:** Bruno Farías Hernández  
**Aplicación de referencia:** MurciaGram (Región de Murcia)  
**Entorno de desarrollo:** Visual Studio Code + Live Server  
**Backend:** Firebase Authentication y Cloud Firestore  

---

## 1. Introducción y objetivos

El presente proyecto integra los conocimientos de los cinco módulos formativos implicados (marcado HTML semántico, hojas de estilo CSS y diseño de interfaces, programación cliente con JavaScript, despliegue/servicios backend en la nube con Firebase y seguridad/protección de datos RGPD-LOPDGDD) mediante el desarrollo de un sistema completo de **registro y autenticación de usuarios** integrado con **MurciaGram**.

La aplicación mantiene una coherencia estética con la página web desarrollada en la tarea anterior (**MurciaGram**: emblema circular rojo granate con la inicial `M`, botones granate, superficie clara, tarjetas limpias y acceso de usuario en la esquina superior derecha), siguiendo el sistema de diseño definido en `design.md` y utilizando Inteligencia Artificial en Visual Studio Code de forma supervisada y crítica en cada fase del desarrollo.

---

## 2. Herramientas de Inteligencia Artificial, modelos y proveedores

### Entorno y agente de programación
- **IDE:** Visual Studio Code.
- **Agente de programación:** **Cline** (extensión de agente de programación integrada en VS Code con lectura directa de archivos del proyecto, planificación de cambios y revisión de diferencias antes de aplicar modificaciones).

### Relación de proveedores y modelos empleados

| Proveedor | Modelo / Servicio | Modalidad | Uso principal en el proyecto |
| :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini API)** | Modelos gratuitos de Gemini configurados en Cline | **Gratuita** (nivel gratuito con límites de uso/cuota) | Análisis de requisitos, definición de `design.md`, generación y adaptación de HTML/CSS/JS y revisión de código |

### Dificultades encontradas durante la configuración y soluciones aplicadas
1. **Configuración de la API gratuita y límites de cuota:** Al trabajar con la modalidad gratuita de Google AI Studio desde Cline, fue necesario ajustar la clave de API, comprobar la disponibilidad del modelo y controlar el tamaño del contexto enviado en cada petición para no saturar los límites por minuto. **Solución:** se revisó la configuración de Cline y se limitó el contexto a los archivos relevantes en cada paso.
2. **Carga de módulos ES (`type="module"`) en local:** Al abrir las páginas HTML directamente desde el sistema de archivos (`file://`), el navegador bloqueaba las importaciones de JavaScript. **Solución:** ejecutar el proyecto en Visual Studio Code mediante **Live Server** (`http://127.0.0.1`).
3. **Coherencia estética con MurciaGram:** Para evitar que el registro y el login parecieran una web distinta a MurciaGram, se adaptaron los tokens de `design.md` y las variables de `css/styles.css` a la paleta granate (`#9F1239`), el emblema `M` y la barra superior con el acceso de usuario en la esquina superior derecha.

---

## 3. Proceso de desarrollo (Flujo en 7 fases)

1. **Análisis de requisitos:** Se revisó el enunciado con apoyo del agente de IA para identificar todos los requisitos obligatorios del registro, el inicio de sesión, las validaciones, el aviso legal RGPD/LOPDGDD y la persistencia en Firebase.
2. **Definición del diseño (`design.md`):** Se elaboró y adaptó `design.md` a la identidad de **MurciaGram**, recogiendo colores, tipografías, espaciados, bordes, radios, sombras, estilos de botones y campos, estados de los elementos, criterios responsive e iconografía.
3. **Planificación:** Se organizó el proyecto en archivos separados por responsabilidad (`index.html`, `registro.html`, `login.html`, `css/styles.css`, `js/firebase-config.js`, `js/validation.js`, `js/auth-register.js`, `js/auth-login.js`, `js/app-index.js` y `firestore.rules`).
4. **Implementación:** Se desarrollaron los formularios de registro y autenticación, los estilos CSS y la interactividad en JavaScript mediante Cline en VS Code, revisando las propuestas generadas.
5. **Integración con Firebase:** Se configuró el proyecto en Firebase con **Firebase Authentication** (correo electrónico y contraseña) y **Cloud Firestore** para guardar los datos adicionales del perfil sin contraseñas y registrar la fecha y hora de cada acceso, junto con sus reglas de seguridad.
6. **Revisión crítica asistida por IA:** Se revisó el código generado para comprobar validaciones, mensajes de error, accesibilidad del botón de mostrar/ocultar contraseña, coherencia con `design.md` y medidas de seguridad/protección de datos.
7. **Pruebas manuales:** Se verificó manualmente el funcionamiento de ambos formularios, la autenticación, el almacenamiento en Firestore y la adaptación a distintas pantallas.

---

## 4. Selección de prompts utilizados y modificaciones relevantes

### Prompt 1 — Planificación y arquitectura
> *"Analiza los requisitos del sistema de registro y autenticación web con Firebase Authentication y Cloud Firestore y propón una estructura modular en HTML, CSS y JavaScript para Visual Studio Code."*

- **Modificación relevante:** Se separaron las validaciones y utilidades comunes en `js/validation.js` y la lógica específica de registro, login y página principal en `js/auth-register.js`, `js/auth-login.js` y `js/app-index.js`.

### Prompt 2 — Definición del sistema de diseño (`design.md`) y coherencia con MurciaGram
> *"Crea y adapta `design.md` como referencia visual del proyecto, manteniendo coherencia con MurciaGram (colores granate, superficie clara, tarjetas, tipografía, espaciados, bordes, sombras, estados de elementos, criterios responsive e iconos)."*

- **Modificación relevante:** Se unificaron los tokens en `:root` dentro de `css/styles.css` y se incorporó el icono de acceso de usuario en la esquina superior derecha.

### Prompt 3 — Formularios de registro y autenticación con validaciones y RGPD/LOPDGDD
> *"Implementa `registro.html` y `login.html` con sus scripts en JavaScript para validar correo electrónico con expresión regular, comprobar campos obligatorios y coincidencia de contraseñas, mostrar/ocultar contraseñas, mostrar mensajes comprensibles, evitar envíos inválidos e incluir el aviso legal RGPD y LOPDGDD."*

- **Modificación relevante:** Se añadieron validaciones en tiempo real al corregir campos con error, control de edad mínima de 14 años (Art. 7 LOPDGDD) y mensajes accesibles asociados a cada campo.

### Prompt 4 — Integración con Firebase Authentication y Cloud Firestore
> *"Conecta el registro y la autenticación con Firebase Authentication y Cloud Firestore para guardar los datos adicionales del perfil sin almacenar contraseñas y registrar la fecha y hora de cada acceso."*

- **Modificación relevante:** Se guardó el perfil en `usuarios/{uid}` (excluyendo cualquier campo de contraseña) y cada acceso con `serverTimestamp()` en la subcolección `usuarios/{uid}/accesos`.

### Prompt 5 — Revisión de seguridad y reglas de Firestore
> *"Revisa las reglas de seguridad de Cloud Firestore para que cada usuario autenticado acceda solo a sus propios datos, no se puedan alterar los accesos registrados y no se guarden contraseñas en Firestore."*

- **Modificación relevante:** Se aplicaron reglas por `request.auth.uid == userId` y bloqueo explícito de campos de contraseña en `firestore.rules`.

---

## 5. Seguridad y protección de datos

- **No almacenamiento de contraseñas en Firestore:** Las contraseñas se gestionan exclusivamente mediante **Firebase Authentication** y nunca se guardan en Cloud Firestore ni en almacenamiento local propio.
- **Validación complementaria en cliente y control en backend:** Las validaciones en HTML y JavaScript evitan envíos erróneos en el navegador, mientras Firebase Authentication y las reglas de seguridad de Cloud Firestore protegen el acceso y la integridad de los datos.
- **Cumplimiento RGPD y LOPDGDD:** El formulario de registro incluye información sobre finalidad, tratamiento, conservación y derechos de protección de datos, junto con la aceptación expresa mediante casilla de verificación y edad mínima de 14 años.

---

## 6. Capturas de pantalla del funcionamiento de la aplicación (Entregable 8)

Con el proyecto ejecutándose en **Live Server** y conectado a **Firebase**, realiza las siguientes capturas de pantalla para incluir en la entrega:

1. **Página principal (`index.html`)** mostrando la coherencia estética con **MurciaGram** y el icono de usuario en la esquina superior derecha (y su menú desplegable).

![Pantalla indice](img/index.png)
2. **Formulario de registro (`registro.html`)** mostrando mensajes de validación ante campos incompletos, correo no válido, contraseñas distintas o casilla RGPD sin marcar.

![Pantalla de registro](img/registro.png)
3. **Mostrar/ocultar contraseña** activado en un campo de contraseña mediante su botón/icono.

![Ocultar/Mostrar contraseña](img/mostrarcontra.png)
4. **Formulario de login (`login.html`)** mostrando un mensaje de error cuando los datos introducidos no son correctos.

![Pantalla de inicio de sesión](img/login.png)
5. **Vista responsive en móvil** (por ejemplo, `375px` de ancho en las herramientas del navegador) comprobando la adaptación de los formularios.

![Vista responsive](img/responsive.png)
6. **Firebase Authentication** en la consola mostrando el usuario registrado por correo electrónico.

![Pantalla de authenticator](img/authenticator.png)
7. **Cloud Firestore** en la consola mostrando el documento del usuario (sin contraseña) y el registro de accesos con fecha y hora.

![Pantalla de Firestore](img/firestore.png)
8. **Vista autenticada en `index.html`** tras iniciar sesión, mostrando los datos del perfil y el historial de accesos.

![Pantalla de vista autenticada](img/vista.png)
