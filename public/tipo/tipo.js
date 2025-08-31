document.addEventListener('DOMContentLoaded', () => {
    cargarTipos();
    document.getElementById('formTipo').onsubmit = guardarTipo;
});

async function cargarTipos() {
    const tbody = document.getElementById('tabla-tipos');
    tbody.innerHTML = '<tr><td colspan="5">Cargando...</td></tr>';
    try {
        const res = await fetch(`${API_URL}/tipos`);
        const tipos = await res.json();
        tbody.innerHTML = tipos.map(t => `
            <tr>
                <td>${t.nombre}</td>
                <td>${t.fechaCreacion ? t.fechaCreacion.substring(0,10) : ''}</td>
                <td>${t.fechaActualizacion ? t.fechaActualizacion.substring(0,10) : ''}</td>
                <td>${t.descripcion}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarTipo('${t._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarTipo('${t._id}')">Eliminar</button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="5">Error al cargar tipos</td></tr>';
    }
}

function abrirModalTipo() {
    document.getElementById('modalTipoLabel').innerText = 'Agregar Tipo';
    document.getElementById('tipoId').value = '';
    document.getElementById('nombreTipo').value = '';
    document.getElementById('descripcionTipo').value = '';
}

async function guardarTipo(e) {
    e.preventDefault();
    const id = document.getElementById('tipoId').value;
    const nombre = document.getElementById('nombreTipo').value;
    const descripcion = document.getElementById('descripcionTipo').value;
    const datos = { nombre, descripcion };

    try {
        let res;
        if (id) {
            res = await fetch(`${API_URL}/tipos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            res = await fetch(`${API_URL}/tipos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }
        if (res.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalTipo')).hide();
            cargarTipos();
        } else {
            alert('Error al guardar tipo');
        }
    } catch (e) {
        alert('Error de red');
    }
}

async function editarTipo(id) {
    try {
        const res = await fetch(`${API_URL}/tipos/${id}`);
        if (!res.ok) return alert('No se pudo cargar el tipo');
        const t = await res.json();
        document.getElementById('modalTipoLabel').innerText = 'Editar Tipo';
        document.getElementById('tipoId').value = t._id;
        document.getElementById('nombreTipo').value = t.nombre;
        document.getElementById('descripcionTipo').value = t.descripcion;
        new bootstrap.Modal(document.getElementById('modalTipo')).show();
    } catch (e) {
        alert('Error al cargar tipo');
    }
}

async function eliminarTipo(id) {
    if (!confirm('¿Seguro que desea eliminar este tipo?')) return;
    try {
        const res = await fetch(`${API_URL}/tipos/${id}`, { method: 'DELETE' });
        if (res.ok) {
            cargarTipos();
        } else {
            alert('No se pudo eliminar el tipo');
        }
    } catch (e) {
        alert('Error de red');
    }
}