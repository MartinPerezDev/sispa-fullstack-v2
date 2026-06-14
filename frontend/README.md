# Página de inicio con Bootstrap

Este documento explica paso por paso cómo se armó `index.html`.

El objetivo es practicar Bootstrap con una estructura simple:

1. Una barra de navegación.
2. Un contenido principal centrado.
3. Dos botones.
4. Un mensaje para el usuario que inició sesión.

## 1. Agregar Bootstrap

Dentro de `<head>` se agregó:

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
```

Este enlace carga los estilos de Bootstrap desde internet. Gracias a esto podemos usar sus clases sin escribir todos los estilos manualmente.

## 2. Estilos generales de la página

```html
<body class="bg-dark text-light" data-bs-theme="dark">
```

Clases utilizadas:

| Clase | Significado |
| --- | --- |
| `bg-dark` | Coloca un fondo oscuro. |
| `text-light` | Coloca un color claro en el texto. |

El atributo `data-bs-theme="dark"` activa el tema oscuro de Bootstrap para los componentes que están dentro del `body`.

## 3. Barra de navegación

```html
<nav class="navbar navbar-expand-md navbar-dark bg-dark border-bottom">
```

| Clase | Significado |
| --- | --- |
| `navbar` | Indica que el elemento es una barra de navegación de Bootstrap. |
| `navbar-expand-md` | Muestra el menú completo desde pantallas medianas. En pantallas pequeñas lo colapsa. |
| `navbar-dark` | Adapta los colores de la navegación para un fondo oscuro. |
| `bg-dark` | Aplica el fondo oscuro. |
| `border-bottom` | Agrega un borde en la parte inferior. |

Dentro de la barra se agregó:

```html
<div class="container">
```

`container` centra el contenido y limita su ancho. También agrega espacio a los costados.

## 4. Nombre de la aplicación

```html
<a class="navbar-brand" href="/index.html">Mi aplicación</a>
```

`navbar-brand` destaca el nombre principal o la marca de la navegación.

## 5. Enlaces de navegación

```html
<ul class="navbar-nav ms-auto">
    <li class="nav-item">
        <a class="nav-link active" href="/index.html">Inicio</a>
    </li>
</ul>
```

| Clase | Significado |
| --- | --- |
| `navbar-nav` | Prepara la lista de enlaces para utilizarla dentro de un navbar. |
| `ms-auto` | Agrega margen automático al comienzo y desplaza los enlaces hacia la derecha. |
| `nav-item` | Identifica cada elemento individual de la navegación. |
| `nav-link` | Aplica el estilo de Bootstrap a cada enlace. |
| `active` | Marca el enlace de la página actual como activo. |

## 5.1. Botón para pantallas pequeñas

Entre la marca y los enlaces se agregó:

```html
<button class="navbar-toggler" type="button"
    data-bs-toggle="collapse"
    data-bs-target="#main-navbar"
    aria-controls="main-navbar"
    aria-expanded="false"
    aria-label="Abrir menú de navegación">
    <span class="navbar-toggler-icon"></span>
</button>
```

| Parte | Significado |
| --- | --- |
| `navbar-toggler` | Aplica el estilo del botón que abre y cierra el menú. |
| `navbar-toggler-icon` | Muestra el icono de tres líneas. |
| `type="button"` | Evita que el botón intente enviar un formulario. |
| `data-bs-toggle="collapse"` | Indica que el botón controla un elemento colapsable. |
| `data-bs-target="#main-navbar"` | Indica que debe abrir o cerrar el elemento con `id="main-navbar"`. |
| `aria-controls` | Informa qué elemento controla el botón. |
| `aria-expanded` | Indica si el menú comienza abierto o cerrado. |
| `aria-label` | Describe el botón para lectores de pantalla. |

Los atributos que comienzan con `aria-` mejoran la accesibilidad. No cambian la apariencia.

## 5.2. Contenedor colapsable

Los enlaces se colocaron dentro de:

```html
<div class="collapse navbar-collapse" id="main-navbar">
```

| Clase | Significado |
| --- | --- |
| `collapse` | Permite ocultar y mostrar el contenido. |
| `navbar-collapse` | Adapta el contenido colapsable para utilizarlo dentro del navbar. |

El valor `main-navbar` debe coincidir en dos lugares:

```html
data-bs-target="#main-navbar"
id="main-navbar"
```

Esta coincidencia permite que Bootstrap sepa qué menú debe controlar.

## 5.3. JavaScript de Bootstrap

Antes de cerrar el `body` se agregó:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
```

La hoja de estilos de Bootstrap controla la apariencia. Este archivo JavaScript controla comportamientos interactivos como abrir y cerrar el menú.

La palabra `bundle` indica que también incluye Popper, una dependencia utilizada por algunos componentes de Bootstrap.

## 5.4. Funcionamiento responsive

La clase `navbar-expand-md` utiliza el breakpoint `md`:

| Tamaño | Comportamiento |
| --- | --- |
| Menor que `md` | Los enlaces se ocultan y aparece el botón hamburguesa. |
| Desde `md` | Los enlaces aparecen completos y el botón se oculta. |

Bootstrap considera `md` a partir de `768px`.

## 6. Contenido principal

```html
<main id="main-index" class="container py-5">
```

| Clase | Significado |
| --- | --- |
| `container` | Centra el contenido y controla su ancho máximo. |
| `py-5` | Agrega espacio arriba y abajo. La letra `p` significa `padding` y la letra `y` representa el eje vertical. |

## 7. Contenido centrado

```html
<section class="text-center">
```

`text-center` centra horizontalmente el texto y los elementos en línea que contiene la sección.

## 8. Título principal

```html
<h1 class="display-4 fw-bold mb-3">Sistema de usuarios</h1>
```

| Clase | Significado |
| --- | --- |
| `display-4` | Aplica un tamaño grande pensado para títulos destacados. |
| `fw-bold` | Usa un peso de fuente en negrita. `fw` significa `font weight`. |
| `mb-3` | Agrega margen inferior. `m` significa `margin` y `b` significa `bottom`. |

## 9. Texto secundario

```html
<p class="lead text-secondary mb-4">
```

| Clase | Significado |
| --- | --- |
| `lead` | Hace que un párrafo sea un poco más grande y destacado. |
| `text-secondary` | Usa un color de texto secundario, menos llamativo. |
| `mb-4` | Agrega margen debajo del párrafo. |

## 10. Contenedor de botones

```html
<div class="mb-4">
```

`mb-4` separa los botones del mensaje que puede aparecer debajo.

## 11. Botones

```html
<a class="btn btn-primary me-2" href="/registro.html">Crear cuenta</a>
<a class="btn btn-outline-light" href="/login.html">Iniciar sesión</a>
```

| Clase | Significado |
| --- | --- |
| `btn` | Aplica la forma y el espaciado básico de un botón. |
| `btn-primary` | Aplica el color principal de Bootstrap. |
| `btn-outline-light` | Crea un botón transparente con borde y texto claros. |
| `me-2` | Agrega margen al final del primer botón. `e` significa `end`. |

Es importante usar siempre `btn` junto con una variante como `btn-primary`.

## 12. Mensaje del usuario

En el HTML se dejó un contenedor vacío:

```html
<div id="user-message"></div>
```

Cuando existe una sesión, `js/index.js` crea este párrafo:

```html
<p class="alert alert-success">Bienvenido...</p>
```

| Clase | Significado |
| --- | --- |
| `alert` | Aplica el formato básico de un mensaje destacado. |
| `alert-success` | Usa los colores de éxito, generalmente verdes. |

## 13. Escala de espacios

Bootstrap utiliza números del `0` al `5` para indicar la cantidad de espacio.

Ejemplos:

| Clase | Resultado |
| --- | --- |
| `mb-3` | Margen inferior de tamaño medio. |
| `mb-4` | Margen inferior más grande. |
| `me-2` | Margen pequeño al final del elemento. |
| `py-5` | Padding grande arriba y abajo. |

La estructura general es:

```text
propiedad + lado + tamaño
```

- `m`: margin.
- `p`: padding.
- `t`: top.
- `b`: bottom.
- `s`: start.
- `e`: end.
- `x`: izquierda y derecha.
- `y`: arriba y abajo.

## 14. JavaScript y sesión

`js/index.js` consulta `localStorage`. Si no hay un usuario con sesión iniciada, termina sin mostrar ningún mensaje.

Si encuentra una sesión:

1. Consulta los datos del usuario.
2. Crea un párrafo.
3. Le asigna las clases `alert alert-success`.
4. Lo agrega dentro de `#user-message`.

De esta forma se mantiene separado:

- HTML para la estructura.
- Bootstrap para la apariencia.
- JavaScript para los datos dinámicos.

---

# Página de administración con Bootstrap

La página `administracion.html` mantiene el mismo tema oscuro y la misma navegación que la página de inicio.

Su contenido tiene tres partes:

1. Una barra de navegación.
2. Un título con una descripción.
3. Una tabla que muestra los usuarios.

## 1. Reutilizar el tema oscuro

```html
<body class="bg-dark text-light" data-bs-theme="dark">
```

Estas clases ya fueron utilizadas en la página de inicio:

| Clase | Significado |
| --- | --- |
| `bg-dark` | Aplica un fondo oscuro. |
| `text-light` | Aplica un color claro al texto. |

`data-bs-theme="dark"` indica que los componentes de Bootstrap deben usar su variante oscura.

## 2. Reutilizar la navegación

La barra de navegación tiene la misma estructura que la de `index.html`:

```html
<nav class="navbar navbar-dark bg-dark border-bottom">
    <div class="container">
```

Reutilizar la misma estructura ayuda a que todas las páginas tengan una apariencia consistente.

La diferencia está en la clase `active`:

```html
<a class="nav-link active" href="/administracion.html">Administración</a>
```

En esta página, `active` se coloca en Administración porque es la sección actual.

## 3. Contenido principal

```html
<main id="main-administracion" class="container py-5">
```

| Clase | Significado |
| --- | --- |
| `container` | Centra el contenido y limita su ancho máximo. |
| `py-5` | Agrega un espacio grande arriba y abajo. |

## 4. Título y descripción

```html
<h1 class="mb-3">Panel de administración</h1>
<p class="text-secondary mb-4">
```

| Clase | Significado |
| --- | --- |
| `mb-3` | Agrega margen debajo del título. |
| `text-secondary` | Muestra el texto con un color secundario. |
| `mb-4` | Agrega un margen mayor debajo de la descripción. |

## 5. Tabla adaptable

La tabla está dentro de este contenedor:

```html
<div class="table-responsive">
```

`table-responsive` permite desplazar horizontalmente la tabla cuando no entra en una pantalla pequeña.

Esto evita que la tabla rompa el ancho de la página en dispositivos móviles.

## 6. Clases de la tabla

```html
<table class="table table-dark table-striped table-hover">
```

| Clase | Significado |
| --- | --- |
| `table` | Aplica el diseño básico de tablas de Bootstrap. |
| `table-dark` | Utiliza colores oscuros en la tabla. |
| `table-striped` | Alterna el color de fondo entre las filas. |
| `table-hover` | Destaca una fila cuando el cursor pasa sobre ella. |

La clase principal es `table`. Las demás clases modifican su apariencia.

## 7. Encabezado y cuerpo

```html
<thead>
    <tr>
        <th>Usuario</th>
        <th>Rol</th>
    </tr>
</thead>
<tbody id="usersList"></tbody>
```

Elementos utilizados:

| Elemento | Función |
| --- | --- |
| `thead` | Contiene el encabezado de la tabla. |
| `tbody` | Contiene las filas con los datos. |
| `tr` | Representa una fila. |
| `th` | Representa una celda de encabezado. |
| `td` | Representa una celda común. |

Estos elementos pertenecen a HTML, no a Bootstrap.

## 8. Mensaje de carga

Antes de recibir los usuarios se muestra:

```html
<td colspan="2" class="text-center">Cargando usuarios...</td>
```

| Parte | Significado |
| --- | --- |
| `colspan="2"` | Hace que la celda ocupe las dos columnas de la tabla. |
| `text-center` | Centra el texto dentro de la celda. |

Cuando llegan los usuarios, JavaScript elimina este mensaje.

## 9. Crear filas con JavaScript

`js/administracion.js` recorre la lista de usuarios:

```js
users.forEach((registeredUser) => {
    const row = document.createElement("tr");
    const usernameCell = document.createElement("td");
    const roleCell = document.createElement("td");
});
```

Por cada usuario se crean:

1. Una fila con `tr`.
2. Una celda para el nombre.
3. Una celda para el rol.

Se utiliza `textContent` para colocar el nombre del usuario de forma segura:

```js
usernameCell.textContent = registeredUser.username;
```

## 10. Badge para el rol

El rol se muestra con un badge:

```js
roleBadge.className = registeredUser.role === "admin"
    ? "badge text-bg-primary"
    : "badge text-bg-secondary";
```

| Clase | Significado |
| --- | --- |
| `badge` | Muestra un texto pequeño con forma de etiqueta. |
| `text-bg-primary` | Usa el color principal de Bootstrap. |
| `text-bg-secondary` | Usa el color secundario de Bootstrap. |

Los administradores utilizan `text-bg-primary`. Los demás roles utilizan `text-bg-secondary`.

## 11. Control de acceso

Antes de mostrar la tabla, JavaScript comprueba si existe una sesión:

```js
if (!localUser || localUser.isLogged !== true) {
    window.location.href = "/login.html";
    return;
}
```

Si no hay una sesión, la persona es enviada al login.

Después comprueba el rol:

```js
if (user.role !== "admin") {
    window.location.href = "/index.html";
    return;
}
```

Si el usuario no es administrador, regresa a la página de inicio.

Esta comprobación mejora la navegación del frontend, pero la seguridad real también debe implementarse en el backend.
