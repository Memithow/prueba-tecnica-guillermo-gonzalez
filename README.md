# Prueba Técnica Full‑Stack Sr. Developer

Este proyecto corresponde a la prueba técnica para Desarrollador Senior Full‑Stack, implementando un módulo de mensajería tipo **inbox** con **Laravel (backend)** y **React/TypeScript (frontend)**.  
El sistema permite listar conversaciones, visualizar mensajes dentro de un hilo, crear nuevas conversaciones y responder mensajes existentes.

---

## 📌 Tecnologías utilizadas
- **Frontend:** React, Vite, TypeScript, TailwindCSS
- **Backend:** Laravel, JWT, MySQL

---

## 📌 Decisiones técnicas relevantes
- Uso de **ApiFactory** en el frontend para centralizar la configuración del cliente HTTP.
- Manejo de autenticación con **JWT**.
- Separación clara de capas en el backend: controladores, servicios y modelos.

---

## 📌 Notas sobre IA
- Se utilizó IA como apoyo para la **creación de estructuras generales y diseño**.
- La **estructura del proyecto fue propia**, y se dieron instrucciones específicas para implementar cada parte, agilizando la construcción del código.
- La IA fue útil para **reducir tiempo de codificación**, pero las decisiones arquitectónicas y la implementación final fueron realizadas de forma manual y adaptada al contexto del proyecto.

---

## 📌 Mejoras futuras
- Uso de **Laravel Resources** para brindar una estructura constante y sólida en las respuestas de las APIs.
- Implementación de **Observers** para indicar el estado de las conversaciones (ej. si tienen mensajes nuevos).
- Integración de **Realtime** para notificaciones en tiempo real entre backend y frontend.
- Uso de **Jobs** para tareas en segundo plano, como envío de correos electrónicos de confirmación de cuenta al registrarse.

---

## 📌 Instalación y ejecución
Cada proyecto cuenta con sus propias instrucciones de instalación y ejecución:
- **Frontend:** ver `prueba-php-laravel/README.md`
- **Backend:** ver `prueba-react/README.md`  

