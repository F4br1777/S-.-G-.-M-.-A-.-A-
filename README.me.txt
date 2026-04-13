================================================================
      DOCUMENTACIÓN TÉCNICA DEL PROYECTO: S.G.M.A.A v1.0
================================================================

1. DESCRIPCIÓN GENERAL
----------------------------------------------------------------
SISTEMA GESTION MANTENIMINETO DE AIRES ACONDICIONADOS (S.G.M.A.A) es una aplicación web integral diseñada para técnicos 
de refrigeración. Su objetivo es digitalizar el historial de 
mantenimiento de equipos de aire acondicionado, permitiendo una 
gestión eficiente de clientes y ofreciendo un portal de consulta 
transparente para el usuario final.

2. ESPECIFICACIONES TÉCNICAS (STACK)
----------------------------------------------------------------
* Lenguajes: HTML5, CSS3 (Diseño responsivo), JavaScript (ES6+).
* Persistencia: LocalStorage (API de almacenamiento web).
* Arquitectura: Frontend Monolítico (Client-side rendering).
* Estilos: 
  - style.css: Manejo de login y componentes comunes.
  - admin.css: Layout del panel administrativo y tablas.

3. ESTRUCTURA DE ARCHIVOS
----------------------------------------------------------------
- index.html / index.js   : Sistema de Login y redirección por roles.
- admin.html / admin.js   : Dashboard técnico, CRUD de clientes y equipos.
- cliente.html / cliente.js: Interfaz de consulta para usuarios finales.
- style.css / admin.css   : Hojas de estilo para la interfaz visual.

4. ESQUEMA DE DATOS (JSON)
----------------------------------------------------------------
La información se organiza bajo la llave 'db_clientes' con la 
siguiente jerarquía de objetos:

{
  "id": "String (ID único)",
  "nombre": "String",
  "email": "String",
  "estado": "String (Pendiente/Completado)",
  "equipos": [
    {
      "id": "Number",
      "marca": "String",
      "modelo": "String",
      "ubicacion": "String",
      "historial": [
        {
          "fecha": "String",
          "presion": "Number (PSI)",
          "consumo": "Number (Amperes)",
          "filtros": "String",
          "notas": "String"
        }
      ]
    }
  ]
}

5. FUNCIONALIDADES CLAVE
----------------------------------------------------------------
* Gestión de Clientes: Creación y eliminación de perfiles técnicos.
* Registro de Mantenimiento: Captura de datos críticos (Presión/Amperaje).
* Generador de Reportes: Función para lanzar ventanas de impresión 
  con formato de ticket profesional.
* Validación de ID: Sistema de búsqueda para clientes basado en 
  filtrado de arrays dinámicos.

6. INSTRUCCIONES DE INSTALACIÓN Y USO
----------------------------------------------------------------
1. Descargar o clonar la carpeta del proyecto.
2. Ejecutar 'index.html' en cualquier navegador moderno.
3. Credenciales de Administrador:
   - Usuario: admin
   - Clave: 1234
4. Los datos guardados persistirán en el navegador aunque se cierre 
   la pestaña, gracias al uso de LocalStorage.

----------------------------------------------------------------
DESARROLLADO POR: Fabrizio Nahuel Ortiz 
Técnico Superior en Desarrollo de Software
San Juan, Argentina - Marzo 2026
================================================================

****************************************************************
            CONTENIDO PARA ARCHIVO README.MD (GITHUB)
****************************************************************

# ❄️ S.G.M.A.A - sistema gestion de mantenimiento de aires acondiciondos 

Sistema web para el control de mantenimientos preventivos y correctivos 
de equipos de climatización.

## 🚀 Características
- Gestión completa de Clientes y Equipos.
- Registro de mediciones técnicas (PSI, Amperaje).
- Portal exclusivo para Clientes mediante ID único.
- Interfaz moderna y adaptable (Responsive Design).
- Sin dependencias externas (Vanilla JS).

## 🛠️ Tecnologías
- HTML5 / CSS3
- JavaScript
- LocalStorage API

## 👨‍💻 Instalación
Basta con abrir el archivo `index.html` en tu navegador. No requiere 
configuración de servidor ni base de datos externa.

---
© 2026 - San Juan, Argentina