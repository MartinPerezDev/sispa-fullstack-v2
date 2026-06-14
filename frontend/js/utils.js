export async function getUser(id) {
    const response = await fetch("http://localhost:8080/user/" + id);
    const user = await response.json();
    return user;
}

export function getLocalUser(){
    const userData = localStorage.getItem("usuario-logueado");
    const localUser = JSON.parse(userData);
    return localUser;
}

export async function getUsers(){
    const response = await fetch("http://localhost:8080/users/");
    const data = await response.json();
    return data.users;
}

export async function updateUserRole(id, role) {
    const response = await fetch("http://localhost:8080/user/" + id + "/role", {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ role })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}
