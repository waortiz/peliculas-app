# Peliculas App

## Descripción
Peliculas App es una aplicación web que permite a los usuarios publicar y gestionar películas. La aplicación está desarrollada utilizando Node.js para el backend y HTML, JavaScript y Bootstrap para el frontend.

## Estructura del Proyecto
El proyecto tiene la siguiente estructura de archivos:

```
peliculas-app
├── public
│   ├── index.html         # Documento HTML principal
│   ├── css
│   │   └── styles.css     # Estilos personalizados
│   └── js
│       └── main.js        # Código JavaScript para la interacción del usuario
├── src
│   └── app.js              # Punto de entrada de la aplicación Node.js
├── package.json            # Configuración de npm
└── README.md               # Documentación del proyecto
```

## Instalación
1. Clona el repositorio:
   ```
   git clone <URL del repositorio>
   ```
2. Navega al directorio del proyecto:
   ```
   cd peliculas-app
   ```
3. Instala las dependencias:
   ```
   npm install
   ```

## Uso
Para iniciar el servidor, ejecuta el siguiente comando:
```
node src/app.js
```
Luego, abre tu navegador y visita `http://localhost:5000` para acceder a la aplicación.

## Características
- Publicación de películas con detalles como título, género, director y productor.
- Interfaz de usuario responsiva utilizando Bootstrap.
- Gestión de datos a través de un servidor Node.js.

## Contribuciones
Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia
Este proyecto está bajo la Licencia MIT.