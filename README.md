# Agenda Estudiantil

Aplicacion movil desarrollada con React Native y Expo para la gestion de horarios, tareas y actividades academicas.  
El proyecto permite a los estudiantes organizar su tiempo de manera practica y visual mediante un calendario interactivo y una interfaz intuitiva.

## Funcionalidades principales

- Inicio de sesion (Login): Permite ingresar con usuario y contrasena.  
- Pantalla principal (Home): Muestra una imagen principal y accesos rapidos a las secciones.  
- Calendario (Calendar): Permite visualizar eventos o recordatorios de estudio.  
- Seccion de caracteristicas (Features): Explica las funciones o ventajas de la aplicacion.  

## Estructura del proyecto

```
├── App.tsx                    # Archivo principal de la aplicacion
├── README.md                  # Descripcion del proyecto
│
├── /components
│   └── CalendarCard.tsx       # Componente de tarjeta para mostrar informacion del calendario
│
├── /navigation
│   ├── AppNavigator.tsx       # Controlador principal de la navegacion
│   └── BottomTabs.tsx         # Navegacion inferior entre pantallas
│
├── /screens
│   ├── Auth.tsx               # Pantalla de autenticacion o bienvenida
│   ├── Features.tsx           # Muestra caracteristicas o funciones destacadas
│   ├── Home.tsx               # Pantalla principal de inicio
│   └── Login.tsx              # Pantalla de inicio de sesion
│
└── /assets                    # Carpeta para imagenes, iconos y recursos multimedia
    ├── home.png
    ├── calendar.png
    └── features.png
```

## Instalacion y ejecucion

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tuusuario/agenda-estudiantil.git
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Crear carpeta de recursos (si no existe):
   ```bash
   mkdir assets
   ```

4. Ejecutar el proyecto:
   ```bash
   npx expo start
   ```
## Tecnologias utilizadas

- React Native  
- Expo  
- React Navigation  
- TypeScript  

## Planificacion futura

| Modulo | Descripcion |
|---------|--------------|
| Autenticacion completa | Conexion con backend y validacion de usuarios. |
| Calendario interactivo | Agregar, editar y eliminar eventos o recordatorios. |
| Notas | Implementar CRUD completo para notas de estudio. |
| Perfil de usuario | Agregar edicion de datos personales y configuraciones. |
| Notificaciones | Implementar alarmas o recordatorios locales. |

