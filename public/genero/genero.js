document.addEventListener('DOMContentLoaded', () => {
    cargarGeneros();
    document.getElementById('formGenero').onsubmit = guardarGenero;
});

async function cargarGeneros() {
    const tbody = document.getElementById('tabla-generos');
    tbody.innerHTML = '<tr><td colspan="6">Cargando...</td></tr>';
    try {
        const res = await fetch(`${API_URL}/generos`);
        const generos = await res.json();
        tbody.innerHTML = generos.map(g => `
            <tr>
                <td>${g.nombre}</td>
                <td>${g.estado}</td>
                <td>${g.fechaCreacion ? g.fechaCreacion.substring(0,10) : ''}</td>
                <td>${g.fechaActualizacion ? g.fechaActualizacion.substring(0,10) : ''}</td>
                <td>${g.descripcion}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarGenero('${g._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarGenero('${g._id}')">Eliminar</button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6">Error al cargar géneros</td></tr>';
    }
}

function abrirModalGenero() {
    document.getElementById('modalGeneroLabel').innerText = 'Agregar Género';
    document.getElementById('generoId').value = '';
    document.getElementById('nombreGenero').value = '';
    document.getElementById('estadoGenero').value = 'Activo';
    document.getElementById('descripcionGenero').value = '';
}

async function guardarGenero(e) {
    e.preventDefault();
    const id = document.getElementById('generoId').value;
    const nombre = document.getElementById('nombreGenero').value;
    const estado = document.getElementById('estadoGenero').value;
    const descripcion = document.getElementById('descripcionGenero').value;
    const datos = { nombre, estado, descripcion };

    try {
        let res;
        if (id) {
            res = await fetch(`${API_URL}/generos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            res = await fetch(`${API_URL}/generos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }
        if (res.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalGenero')).hide();
            cargarGeneros();
        } else {
            alert('Error al guardar género');
        }
    } catch (e) {
        alert('Error de red');
    }
}

async function editarGenero(id) {
    try {
        const res = await fetch(`${API_URL}/generos/${id}`);
        if (!res.ok) return alert('No se pudo cargar el género');
        const g = await res.json();
        document.getElementById('modalGeneroLabel').innerText = 'Editar Género';
        document.getElementById('generoId').value = g._id;
        document.getElementById('nombreGenero').value = g.nombre;
        document.getElementById('estadoGenero').value = g.estado;
        document.getElementById('descripcionGenero').value = g.descripcion;
        new bootstrap.Modal(document.getElementById('modalGenero')).show();
    } catch (e) {
        alert('Error al cargar género');
    }
}

async function eliminarGenero(id) {
    if (!confirm('¿Seguro que desea eliminar este género?')) return;
    try {
        const res = await fetch(`${API_URL}/generos/${id}`, { method: 'DELETE' });
        if (res.ok) {
            cargarGeneros();
        } else {
            alert('No se pudo eliminar el género');
        }
    } catch (e) {
        alert('Error de red');
    }
}