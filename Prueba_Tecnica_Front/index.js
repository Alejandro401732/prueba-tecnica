const form = document.getElementById("registroForm");
const tabla = document.getElementById("tablaRegistros");
const BASE_URL = "http://pruebatecnica.somee.com/api/usuario";


document.addEventListener("DOMContentLoaded", () => {
    obtenerLista();
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        registrarUsuario();
    });
});

const obtenerLista = async () => {
    let lista = [];
    const res = await fetch(BASE_URL);
    const data = await res.json();
    lista = [...data];
    tabla.innerHTML = "";
    lista.map( (e) => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td><input value="${e.nombre}" id="n${e.id}" disabled /></td>
            <td><input value="${e.correo}" id="c${e.id}" disabled /></td>
            <td><input value="${e.edad}" id="e${e.id}" disabled /></td>
            <td><span class="delete" id="${e.id}"><i class="fa-solid fa-trash" ></span></i></td>
            <td>
                <span class="update" id="u${e.id}"><i class="fa-solid fa-pen-to-square"></i></i></span>
                <span class="confirmUpdate" id="cu${e.id}" ><i class="fa-solid fa-circle-check"></i></span>
            </td>
        `;

        tabla.appendChild(fila);
        document.getElementById(e.id).addEventListener("click", () => {
            eliminarUsuario(e.id)
        });
        document.getElementById("u"+e.id).addEventListener("click", () => {
            console.log(`cu${e.id}`);
            document.getElementById(`cu${e.id}`).style.display = "inline";
            document.getElementById(`u${e.id}`).style.display = "none";

            document.getElementById(`n${e.id}`).disabled = false;
            document.getElementById(`c${e.id}`).disabled = false;
            document.getElementById(`e${e.id}`).disabled = false;

        });

        document.getElementById("cu"+e.id).addEventListener("click", () => {
            editarUsuario(e)
        });
    });
}

const registrarUsuario = async () => {
    const message = document.getElementById("pMensaje");
    try {
        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const edad = document.getElementById("edad").value;

        const datos = {
            nombre,
            correo,
            edad
        }

        console.log(datos);
        const res = await fetch(BASE_URL, {
            body: JSON.stringify(datos),
            method: "POST",
            headers: {"content-type": "application/json"}
        });
        const mensaje = await res.text();
        message.innerText = mensaje;
        if (res.ok) {
            message.style.color = "green";
            form.reset();
        }else{
            message.style.color = "red";
        }
        obtenerLista();
    } catch (error) {
        message.innerText = "Hubo un error al realizar el proceso";
        message.style.color = "red";
    } finally {
        message.style.display = "block";
    }
    
}

const eliminarUsuario = async (id) => {
    const message = document.getElementById("pMensaje");
    try {

        const res = await fetch(BASE_URL + "?id=" + id, {
            method: "DELETE",
            headers: {"content-type": "application/json"}
        });
        const mensaje = await res.text();
        message.innerText = mensaje;
        if (!res.ok) {
            message.style.color = "red";
        } else {
            message.style.color = "green";
        }
        obtenerLista();
    } catch (error) {
        message.innerText = "Hubo un error al realizar el proceso";
        message.style.color = "red";
    } finally {
        message.style.display = "block";
    }
    
}

const editarUsuario = async (e) => {
    const message = document.getElementById("pMensaje");
    try {
        const nombre = document.getElementById(`n${e.id}`).value;
        const correo = document.getElementById(`c${e.id}`).value;
        const edad = document.getElementById(`e${e.id}`).value;

        const usuario = {
            nombre,
            correo,
            edad,
            id: e.id
        }
        console.log(usuario);
        const res = await fetch(BASE_URL, {
            method: "PUT",
            headers: {"content-type": "application/json"},
            body:  JSON.stringify(usuario)
        });
        const mensaje = await res.text();
        message.innerText = mensaje;
        if (!res.ok) {
            message.style.color = "red";
            
        } else{
            message.style.color = "green";
        }
        obtenerLista();
    } catch (error) {
        message.innerText = "Hubo un error al realizar el proceso";
        message.style.color = "red";
    } finally {
        message.style.display = "block";
    }
    
}