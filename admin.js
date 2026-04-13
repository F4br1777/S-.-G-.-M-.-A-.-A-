// admin.js

// 1. Inicialización
let clientes = JSON.parse(localStorage.getItem('db_clientes')) || [
    { id: "001", nombre: "Juan Pérez", email: "juan@clima.com", estado: "Pendiente", equipos: [] },
    { id: "002", nombre: "Ana Gómez", email: "ana@servicios.com", estado: "Completado", equipos: [] }
];

let clienteSeleccionadoId = null;
let equipoSeleccionadoid = null;

// 2. Cargar los Clientes
function cargarClientes() {
    const cuerpoTabla = document.getElementById('listaClientes');
    if (!cuerpoTabla) return;
    cuerpoTabla.innerHTML = "";
    
    clientes.forEach(cliente => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${cliente.id}</td>
            <td>${cliente.nombre}</td>
            <td>${cliente.email}</td>
            <td><strong>${cliente.estado}</strong></td>
            <td>
                <button onclick="gestionarCliente('${cliente.id}')">Gestionar</button>
                <button onclick="eliminarCliente('${cliente.id}')" style="color: red; margin-left: 10px;">Eliminar</button>
            </td>
        `;
        cuerpoTabla.appendChild(fila);
    });
}

// 3. Formulario para los Nuevos Cliente
const form = document.getElementById('formNuevoCliente');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const nuevoCliente = {
            id: "00" + (clientes.length + 1),
            nombre: document.getElementById('nuevoNombre').value,
            email: document.getElementById('nuevoEmail').value,
            estado: document.getElementById('nuevoEstado').value,
            equipos: []
        };
        clientes.push(nuevoCliente);
        localStorage.setItem('db_clientes', JSON.stringify(clientes));
        cargarClientes();
        this.reset();
    }); 
}

// 4. Funciones de la ventana emergente y Equipos
function gestionarCliente(id) {
    clienteSeleccionadoId = id;
    const cliente = clientes.find(c => c.id === id);
    document.getElementById('tituloModal').innerText = `Equipos de: ${cliente.nombre}`;
    document.getElementById('modalEquipos').style.display = "block";
    mostrarEquipos();
}

function cerrarModal() {
    document.getElementById('modalEquipos').style.display = "none";
}

function mostrarEquipos() {
    const tablaEquipos = document.getElementById('listaEquipos');
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    tablaEquipos.innerHTML = ""; 
    
    if (cliente && cliente.equipos) {
        cliente.equipos.forEach(eq => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${eq.marca}</td>
                <td>${eq.modelo}</td>
                <td>${eq.ubicacion}</td>
                <td>
                    <button onclick="abrirHistorial(${eq.id})" style="color:blue;">Historial</button>
                    <button onclick="eliminarEquipo(${eq.id})" style="color:red; margin-left:10px;">Eliminar</button>
                </td>
            `;
            tablaEquipos.appendChild(fila);
        });
    }
}

function agregarEquipo() {
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    const nuevoEq = {
        id: Date.now(),
        marca: document.getElementById('eqMarca').value,
        modelo: document.getElementById('eqModelo').value,
        ubicacion: document.getElementById('eqUbicacion').value,
        historial: [] 
    };
    cliente.equipos.push(nuevoEq);
    localStorage.setItem('db_clientes', JSON.stringify(clientes));
    mostrarEquipos();
    
    document.getElementById('eqMarca').value = "";
    document.getElementById('eqModelo').value = "";
    document.getElementById('eqUbicacion').value = "";
}

function eliminarEquipo(idEq) {
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    cliente.equipos = cliente.equipos.filter(e => e.id !== idEq);
    localStorage.setItem('db_clientes', JSON.stringify(clientes));
    mostrarEquipos();
}

function eliminarCliente(id) {
    if (confirm("¿Eliminar cliente?")) {
        clientes = clientes.filter(c => c.id !== id);
        localStorage.setItem('db_clientes', JSON.stringify(clientes));
        cargarClientes();
    }
}

document.getElementById('btnSalir').addEventListener('click', () => {
    window.location.href = 'index.html';
});

document.addEventListener('DOMContentLoaded', cargarClientes);

// 5 abre el historial de un equipo específico 
function abrirHistorial(idEq){
    equipoSeleccionadoid = idEq; // para guardar el id del equipo con el cual estamos laburando
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId); 
    const equipo = cliente.equipos.find(e => e.id === idEq);
    
    // EN CASO de que el equipo no tenga el historial se hace agregando el arreglo
    if(!equipo.historial) equipo.historial = []; 
    
    document.getElementById('tituloHistorial').innerText = `historial ${equipo.marca} - ${equipo.ubicacion}`;
    document.getElementById('modalHistorial').style.display = "block";
    mostrarMantenimiento();
}

// 6 cerrar la ventana del historial 
function cerrarVentanaHistorial(){
    document.getElementById('modalHistorial').style.display = "none";
}

// 7 guardar un nuevo registro tecnico con los datos de fecha presion etc del equipo 
function guardarRegistro(){
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    const equipo = cliente.equipos.find(e => e.id === equipoSeleccionadoid); 
    
    //creamos el objeto de registro con los datos del input 
    const nuevoRegistro = {
        fecha: new Date().toLocaleDateString(), //una fecha automática con el formato local
        presion: document.getElementById('hPresion').value,
        consumo: document.getElementById('hConsumo').value,
        filtros:document.getElementById('hFiltros').value,
        notas:document.getElementById('hNotas').value
    };
    
    //guardamos el historial de ese equipo en el arreglo historial del equipo
    equipo.historial.unshift(nuevoRegistro); //unshift para agregar al inicio del arreglo que se acaba de crear 
    
    //guardamos el array actualizado en localStorage
    localStorage.setItem('db_clientes', JSON.stringify(clientes));
    
    //limpieza de los campos y recarga lisya 
    document.getElementById('hPresion').value =""; 
    document.getElementById('hConsumo').value ="";
    document.getElementById('hNotas').value ="";
    
    mostrarMantenimiento();
    alert('registro guardado exitosamente');
 }

 //dibuija las tarjetas del historial de la ventana emergente 
 function mostrarMantenimiento(){
    const contenedor = document.getElementById('listarHistorial'); 
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    const equipo = cliente.equipos.find(e => e.id === equipoSeleccionadoid); 
    contenedor.innerHTML = ""; // lim´pia antes de recargar 
    
    if (equipo.historial && equipo.historial.length === 0){
        contenedor.innerHTML = "<p>no hay registros tecnicos para el equipo</p>";
        return; 
    }

    // creamos una tajeta por cada mantenimiento que se haga 
    equipo.historial.forEach(reg => {
        const card = document.createElement('div');
        card.style = "border-left: 5px solid #e67e22; background: #fdfdfd; padding: 10px; margin-bottom: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);";
        card.innerHTML = `
            <p><strong>Fecha:</strong> ${reg.fecha}</p>
            <p><strong>tecnico midio:</strong> ${reg.presion} PSI ${reg.consumo} AMPERES</p>
            <p><strong>Filtros:</strong> ${reg.filtros}</p>
            <p style="font-style: italic;">"${reg.notas}"</p>
            <button onclick ="generarReporte('${reg.fecha}', '${reg.presion}', '${reg.consumo}','${reg.notas}')"
            style ="margin-top: 10px; background-color: #3498db; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;"
            >Generar Reporte
            </button>
        `; 
        contenedor.appendChild(card);
    });
}

//creacion de la funcion reporte de la manera mas sipmle (bloc notas )
function generarReporte(fecha, presion, consumo, notas){
    const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
    const equipo = cliente.equipos.find(e => e.id === equipoSeleccionadoid);
    
    //reporte al mejor estilo bloc de notas 
    const textoReporte = `
================================================================
                 REPORTE DE SERVICIO TECNICO 
================================================================
fecha : ${fecha}
cliente: ${cliente.nombre}
equipo: ${equipo.marca} - ${equipo.ubicacion}
================================================================
detalles tecnicos:
*presion de trabajo : ${presion} PSI
*consumo electrico : ${consumo} AMPERES 
=================================================================
*notas del tecnico : 
${notas} 
================================================================
Estado : finalizado
================================================================
    `;
    
    // lamamos a la funcion que abre la ventana 
    lanzarVentanaReporte(textoReporte, cliente.nombre);
}

// Esta es la función que realmente abre la pestaña
function lanzarVentanaReporte(contenido, nombreCliente){
    const ventana = window.open('','_blank'); // Si esto devuelve 'null', es por el bloqueador de popups
    if (ventana) {
        ventana.document.write(`
            <body style="background-color: #f0f0f0; display: flex; justify-content: center; padding: 20px;">
                <pre style="background: white; padding: 30px; border: 1px solid #ccc; font-family: monospace; box-shadow: 5px 5px 15px rgba(0,0,0,0.1); text-align: left;">
${contenido}
                </pre>
            </body>
        `);
        ventana.document.title = 'Reporte_' + nombreCliente;
        ventana.document.close(); // Importante para que termine de cargar
    } else {
        alert("¡Por favor, habilita las ventanas emergentes para ver el reporte!");
    }
}
