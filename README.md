# Proyecto Escuela Práctica  
## Sistema de Gestión de Inventario para Señalamiento Vial  

## Grupo y Carrera:
Desarrollo de Software Multiplataforma 5°A

## Equipo: 
NOVAK
2

## Líder del proyecto:
Isaac Tavares Ponce

## Integrantes:
- Saul Eduardo Canseco Córdova  
- Christofer Sebastián Sánchez Rodríguez   
- Juandiego Esquivel Velázquez

---

## Descripción del proyecto:
Este proyecto consiste en el desarrollo de un sistema de gestión de inventario enfocado en una empresa de señalamiento vial en Aguascalientes.

El sistema permite administrar productos de señalización horizontal y vertical, controlar existencias, registrar entradas y salidas de materiales, así como gestionar proveedores y usuarios. Su objetivo es mejorar la organización, reducir errores operativos y optimizar el control de los insumos utilizados en proyectos viales.

---

## Funcionalidades principales:
- Registro y gestión de productos de señalamiento vial  
- Clasificación por categorías (horizontal y vertical)  
- Control de stock mínimo y stock actual  
- Registro de entradas y salidas
- Gestión de proveedores  
- Control de usuarios y roles  
- Validación de datos en formularios  
- Manejo de errores en el sistema  

---

## Tecnologías utilizadas:
- Angular  
- TypeScript  
- HTML  
- CSS  
- Node.js  
- Express  
- MySQL  

---

## Requisitos previos:
- Node.js instalado  
- Angular CLI instalado  
- MySQL o phpMyAdmin  
- Navegador web moderno  

---

## Configuración de la base de datos:
- Crear la base de datos en MySQL o mediante phpMyAdmin  
- Importar el archivo `.sql` proporcionado en el proyecto  
- Verificar que las tablas se hayan creado correctamente  
- Configurar las credenciales de conexión en el backend (archivo `.env`)  

---

## Instrucciones de ejecución:

```bash
git clone https://github.com/IsaacTavares/APLICACION-PROYECTO-DE-ESCUELA-PRACTICA-2.git
cd nombre-del-proyecto

# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
ng serve