//logica de pagina de cliente 

// conectamos con la misma "db" del administrador 
let clientes = JSON.parse(localStorage.getItem("db_clientes")) || [];

function consultarCliente(){
    const idBuscado = document.getElementById('inputIdCliente').value;
    const cliente = clientes.find(c => c.id === idBuscado);
    
    if (cliente) {
        document.getElementById('resultadoCliente').style.display = "block";
        document.getElementById('nombreClienteConsulta').innerText = `bienvenid@, ${cliente.nombre}`;
        dibujarEquipos(cliente);
    } else { 
    alert("ID de cliente no encontrado. debe verificar el numero");
    }
}

//dinujar equipos 
function dibujarEquipos(cliente) {
    const contenedor = document.getElementById('listaEquiposCliente');
    contenedor.innerHTML = "";

    cliente.equipos.forEach(eq => {
        const div = document.createElement('div');
        div.className = "card";
        div.style = "margin-bottom: 10px; padding: 15px; display: flex; justify-content: space-between; align-items: center;";
        div.innerHTML = `
            <div>
                <strong>${eq.marca}</strong> - ${eq.ubicacion} (${eq.modelo})
            </div>
            <button onclick="verDetalles('${cliente.id}', ${eq.id})" style="background: #3498db; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">
                Ver Historial
            </button>
        `;
        contenedor.appendChild(div);
    });
}

function verDetalles(clienteId, equipoId){
    const cliente = clientes.find(c => c.id === clienteId);
    const equipo = cliente.equipos.find(e => e.id === equipoId);
    
    document.getElementById('modalHistorialCliente').style.display ="block";
    document.getElementById('tituloHistorialCliente').innerText =`Historial: ${equipo.marca} en ${equipo.ubicacion}`;
    
    
    const contenedor = document.getElementById('contenedorTarjetasCliente');
    contenedor.innerHTML ="";
    
    
    if(equipo.historial.length === 0){
        contenedor.innerHTML="<p> todavia no hay registros de mantenimiento aun</p>";
        return;
    }
    
    equipo.historial.forEach(reg => {
        const card = document.createElement('div');
        card.style = "border-left: 5px solid #3498db; background: #f9f9f9; padding: 15px; margin-bottom: 10px; border-radius: 4px;";
        card.innerHTML=`
            <p><strong>Fecha:</strong> ${reg.fecha}</p>
            <p><strong>Detalles:</strong> Presión: ${reg.presion} PSI | Consumo: ${reg.consumo} A</p>
            <p><strong>Filtros:</strong> ${reg.filtros}</p>
            <p><strong>Notas del técnico:</strong> <em>${reg.notas}</em></p>
        `;
        contenedor.appendChild(card);
    });
}

function cerrarModalCliente(){
    document.getElementById('modalHistorialCliente').style.display="none";
}
