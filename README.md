# Laboratorio 10 – Componentes y eventos en React

**Curso:** Desarrollo de Aplicaciones Empresariales  
**Estudiante:** Miriam Machaca Calcina  
**Institución:** Tecsup

## Descripción

Aplicación web para la consulta y registro de productos, desarrollada mediante componentes funcionales de React, Material-UI y un servicio REST implementado con Django REST Framework.

## Tecnologías utilizadas

- React y Vite.
- Material-UI (MUI).
- JavaScript y Fetch API.
- Python y Django.
- Django REST Framework.
- SQLite.
- django-cors-headers.

## Funcionalidades

- Consulta de productos mediante GET.
- Registro de productos mediante POST.
- Componentes reutilizables y comunicación mediante props.
- Gestión de estados con useState.
- Manejo de eventos onChange, onClick y onSubmit.
- Validación de campos obligatorios y valores positivos.
- Validación de códigos duplicados desde el backend.
- Actualización dinámica del listado de productos.
- Persistencia de datos en SQLite.

## Instalación y ejecución

### 1. Backend Django

Desde la carpeta raíz del proyecto, ejecutar en PowerShell:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py loaddata productos
.\venv\Scripts\python.exe manage.py runserver
```

Servicio web: http://localhost:8000/api/producto/

### 2. Frontend React

Abrir otra terminal en la carpeta raíz del proyecto y ejecutar:

```powershell
npm ci
npm run dev
```

Aplicación web: http://localhost:5173/

## Componentes principales

| Archivo | Responsabilidad |
|---|---|
| App.jsx | Integración de componentes y comunicación con la API. |
| ProductoTabla.jsx | Visualización del listado de productos. |
| ProductoForm.jsx | Registro, validación y limpieza del formulario. |
| index.css | Estilos generales de la aplicación. |
| models.py | Modelo de datos de productos. |
| serializers.py | Serialización y validación de datos. |
| views.py | Operaciones de consulta y registro. |

## Datos iniciales

El proyecto incluye un fixture para inicializar la base de datos con los productos solicitados en el laboratorio:

| Código | Descripción | Precio (S/) |
|---:|---|---:|
| 1 | Coca cola | 2.33 |
| 2 | Fanta | 1.70 |

## Consideraciones

El proyecto fue desarrollado con fines académicos y está configurado para su ejecución en un entorno local. No incluye los entornos virtuales, las dependencias de Node.js ni la base de datos utilizada durante las pruebas.