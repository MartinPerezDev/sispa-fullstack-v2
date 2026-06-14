import { getUser, getLocalUser } from "./utils.js";

async function main() {
    const localUser = getLocalUser();

    if (!localUser || localUser.isLogged !== true) {
        return;
    }

    const dataUser = await getUser(localUser.userId);
    const userMessage = document.getElementById("user-message");
    const message = document.createElement("p");

    message.className = "alert alert-success";
    message.innerText = "Bienvenido " + dataUser.username + ". Tu rol es " + dataUser.role + ".";

    userMessage.appendChild(message);
}

main();
