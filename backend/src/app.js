import express, { response } from "express";
import cors from "cors";
import { db } from "./config/firebase.js";

const app = express();

//configuracion para aceptar JSON en el body
app.use(express.json());
//configuracion para poder conectarme desde el frontend
app.use(cors());

const users = [];

//Rutas
app.post("/register", async function (req, res) {
    const username = req.body.username;
    const password = req.body.password;

    const newUser={
        username, 
        password,
        role : "user"
    }
    const result = await db.collection("users").add(newUser);

    res.status(201).json({
        message: "usuario registrado correctamente",
        username: username,
        id : result.id
    });
});

app.post("/login", async function (req, res) {
    const username = req.body.username;
    const password = req.body.password;
    
    const usersDB = await db.collection("users").where("username", "==" , username).where("password", "==", password).get();
    if(usersDB.empty){
        return res.status(404).json({
            message : "usuario o contraseña incorrectos"
        });        
    }
    const userData = usersDB.docs[0];
    const user = {
        id: userData.id,
        username: userData.data().username,
        role : userData.data().role
    }

    res.status(200).json({
        message: "usuario logueado correctamente",
        username: user.username, 
        role: user.role,
        id: user.id
    });

});

app.get("/user/:id", async function (req, res){
    const id = req.params.id;
    const userDB = await db.collection("users").doc(id).get();

    if(userDB.exists === false){
        return res.status(404).json({
            message: "usuario no encontrado"
        })
    }
    
    res.status(200).json({
        id: userDB.id,
        username :  userDB.data().username,
        role : userDB.data().role
    })
});

app.get("/users", async function (req, res){
    const usersDB = await db.collection("users").get();
    const users = usersDB.docs.map((userDb)=> {
        return {
            id: userDb.id,
            username: userDb.data().username,
            role: userDb.data().role
        }
    });

    res.status(200).json({
        message : "Lista de usuarios",
        users
    })
});

app.put("/user/:id/role", async function (req, res) {
    const id = req.params.id;
    const role = req.body.role;

    if (role !== "admin" && role !== "user") {
        return res.status(400).json({
            message: "rol no válido"
        });
    }

    const userReference = db.collection("users").doc(id);
    const userDB = await userReference.get();

    if (userDB.exists === false) {
        return res.status(404).json({
            message: "usuario no encontrado"
        });
    }

    await userReference.update({ role });

    res.status(200).json({
        message: "rol actualizado correctamente",
        id,
        role
    });
});

app.listen(8080, function () {
    console.log("servidor funcionando")
});
