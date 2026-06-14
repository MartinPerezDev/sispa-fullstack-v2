# Actualización de roles de usuario

Este documento explica los cambios realizados para permitir que un administrador cambie el rol de un usuario.

La solución se divide en dos partes:

1. El backend actualiza el rol en Firebase.
2. El frontend permite elegir y guardar el nuevo rol.

## 1. Endpoint del backend

En `backend/src/app.js` se agregó esta ruta:

```js
app.put("/user/:id/role", async function (req, res) {
    // Actualización del rol
});
```

La ruta recibe:

- `id`: identificador del usuario.
- `role`: nuevo rol enviado en el cuerpo de la petición.

Ejemplo de petición:

```text
PUT http://localhost:8080/user/ID_DEL_USUARIO/role
```

Contenido enviado:

```json
{
    "role": "admin"
}
```

## 2. Obtener los datos

El endpoint obtiene los valores de esta manera:

```js
const id = req.params.id;
const role = req.body.role;
```

- `req.params.id` obtiene el `id` incluido en la URL.
- `req.body.role` obtiene el rol enviado como JSON.

## 3. Validar el rol

Solo se aceptan los roles `admin` y `user`:

```js
if (role !== "admin" && role !== "user") {
    return res.status(400).json({
        message: "rol no válido"
    });
}
```

El código `400` indica que los datos enviados no son válidos.

## 4. Buscar al usuario

Se crea una referencia al documento de Firebase:

```js
const userReference = db.collection("users").doc(id);
const userDB = await userReference.get();
```

Después se comprueba que el usuario exista:

```js
if (userDB.exists === false) {
    return res.status(404).json({
        message: "usuario no encontrado"
    });
}
```

El código `404` indica que el usuario no fue encontrado.

## 5. Actualizar Firebase

La actualización se realiza con:

```js
await userReference.update({ role });
```

Firebase modifica únicamente la propiedad `role`. Los demás datos del usuario permanecen iguales.

## 6. Función del frontend

En `frontend/js/utils.js` se agregó:

```js
export async function updateUserRole(id, role) {
    const response = await fetch(
        "http://localhost:8080/user/" + id + "/role",
        {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ role })
        }
    );
}
```

Partes importantes:

| Código | Significado |
| --- | --- |
| `method: "PUT"` | Indica que se actualizará un recurso existente. |
| `content-type` | Informa que se envía contenido JSON. |
| `JSON.stringify()` | Convierte el objeto JavaScript en texto JSON. |
| `response.ok` | Indica si la respuesta fue exitosa. |

## 7. Nueva columna en la tabla

En `administracion.html` se agregó una tercera columna:

```html
<th>Acción</th>
```

El mensaje de carga ahora ocupa tres columnas:

```html
<td colspan="3" class="text-center">
    Cargando usuarios...
</td>
```

## 8. Selector de roles

Por cada usuario, JavaScript crea un elemento `select`:

```js
const roleSelect = document.createElement("select");
roleSelect.className = "form-select";
```

La clase Bootstrap `form-select` aplica el diseño de Bootstrap a una lista desplegable.

El selector contiene dos opciones:

```js
userOption.value = "user";
userOption.textContent = "Usuario";

adminOption.value = "admin";
adminOption.textContent = "Administrador";
```

## 9. Botón para guardar

También se crea un botón:

```js
saveButton.className = "btn btn-primary";
saveButton.textContent = "Guardar";
```

Clases Bootstrap utilizadas:

| Clase | Significado |
| --- | --- |
| `btn` | Aplica el estilo básico de botón. |
| `btn-primary` | Aplica el color principal de Bootstrap. |

## 10. Evento del botón

Cuando se presiona Guardar:

```js
await updateUserRole(registeredUser.id, roleSelect.value);
```

Se envían:

- El identificador del usuario.
- El valor elegido en el selector.

Mientras se procesa la petición, el botón se desactiva:

```js
saveButton.disabled = true;
saveButton.textContent = "Guardando...";
```

Al terminar vuelve a su estado normal.

## 11. Archivos modificados

- `backend/src/app.js`
- `frontend/administracion.html`
- `frontend/js/administracion.js`
- `frontend/js/utils.js`

El listado `GET /users` también se ajustó para devolver solamente:

- `id`
- `username`
- `role`

La contraseña no es necesaria en la página de administración y no debe enviarse al navegador.

## 12. Cómo probarlo

1. Iniciar el backend.
2. Abrir el frontend con un servidor local.
3. Iniciar sesión con un usuario administrador.
4. Entrar a Administración.
5. Elegir un rol.
6. Presionar Guardar.
7. Recargar la página y comprobar que el rol se mantuvo.

## 13. Aclaración de seguridad

Esta implementación es sencilla y sirve para aprender el flujo completo.

Actualmente el backend no comprueba que quien llama al endpoint sea realmente un administrador. Antes de utilizar este sistema en producción se debe agregar autenticación y autorización en el backend.
