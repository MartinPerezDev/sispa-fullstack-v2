import { getUser, getLocalUser, getUsers, updateUserRole } from "./utils.js";

async function main() {
    const localUser = getLocalUser();

    if (!localUser || localUser.isLogged !== true) {
        window.location.href = "/login.html";
        return;
    }

    const user = await getUser(localUser.userId);

    if (user.role !== "admin") {
        window.location.href = "/index.html";
        return;
    }

    const users = await getUsers();
    const usersList = document.getElementById("usersList");

    usersList.innerHTML = "";

    users.forEach((registeredUser) => {
        const row = document.createElement("tr");
        const usernameCell = document.createElement("td");
        const roleCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const roleSelect = document.createElement("select");
        const userOption = document.createElement("option");
        const adminOption = document.createElement("option");
        const saveButton = document.createElement("button");

        usernameCell.textContent = registeredUser.username;

        roleSelect.className = "form-select";
        userOption.value = "user";
        userOption.textContent = "Usuario";
        adminOption.value = "admin";
        adminOption.textContent = "Administrador";

        roleSelect.append(userOption, adminOption);
        roleSelect.value = registeredUser.role;

        saveButton.className = "btn btn-primary";
        saveButton.textContent = "Guardar";

        saveButton.addEventListener("click", async function () {
            saveButton.disabled = true;
            saveButton.textContent = "Guardando...";

            try {
                await updateUserRole(registeredUser.id, roleSelect.value);
                alert("Rol actualizado correctamente");
            } catch (error) {
                alert(error.message);
            } finally {
                saveButton.disabled = false;
                saveButton.textContent = "Guardar";
            }
        });

        roleCell.appendChild(roleSelect);
        actionCell.appendChild(saveButton);
        row.append(usernameCell, roleCell, actionCell);
        usersList.appendChild(row);
    });
}

main();
