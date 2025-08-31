document.addEventListener('DOMContentLoaded', () => {
    cargarDirectores();
    document.getElementById('formDirector').onsubmit = guardarDirector;
});

async function cargarDirectores() {
    const tbody = document.getElementById('tabla-directores');
    tbody.innerHTML = '<tr><td colspan="5">Cargando...</td></tr>';
    try {
        const res = await fetch(`${API_URL}/directores`);
        const directores = await res.json();
        tbody.innerHTML = directores.map(d => `
            <tr>
                <td>${d.nombres}</td>
                <td>${d.estado}</td>
                <td>${d.fechaCreacion ? d.fechaCreacion.substring(0,10) : ''}</td>
                <td>${d.fechaActualizacion ? d.fechaActualizacion.substring(0,10) : ''}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarDirector('${d._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarDirector('${d._id}')">Eliminar</button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="5">Error al cargar directores</td></tr>';
    }
}

function abrirModalDirector() {
    document.getElementById('modalDirectorLabel').innerText = 'Agregar Director';
    document.getElementById('directorId').value = '';
    document.getElementById('nombresDirector').value = '';
    document.getElementById('estadoDirector').value = 'Activo';
}

async function guardarDirector(e) {
    e.preventDefault();
    const id = document.getElementById('directorId').value;
    const nombres = document.getElementById('nombresDirector').value;
    const estado = document.getElementById('estadoDirector').value;
    const datos = { nombres, estado };

    try {
        let res;
        if (id) {
            res = await fetch(`${API_URL}//directores/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            res = await fetch(`${API_URL}/directores`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }
        if (res.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalDirector')).hide();
            cargarDirectores();
        } else {
            alert('Error al guardar director');
        }
    } catch (e) {
        alert('Error de red');
    }
}

async function editarDirector(id) {
    try {
        const res = await fetch(`${API_URL}/directores/${id}`);
        if (!res.ok) return alert('No se pudo cargar el director');
        const d = await res.json();
        document.getElementById('modalDirectorLabel').innerText = 'Editar Director';
        document.getElementById('directorId').value = d._id;
        document.getElementById('nombresDirector').value = d.nombres;
        document.getElementById('estadoDirector').value = d.estado;
        new bootstrap.Modal(document.getElementById('modalDirector')).show();
    } catch (e) {
        alert('Error al cargar director');
    }
}

async function eliminarDirector(id) {
    if (!confirm('¿Seguro que desea eliminar este director?')) return;
    try {
        const res = await fetch(`${API_URL}/directores/${id}`, { method: 'DELETE' });
        if (res.ok) {
            cargarDirectores();
        } else {
            alert('No se pudo eliminar el director');
        }
    } catch (e) {
        alert('Error de red');
    }
}