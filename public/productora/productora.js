// filepath: d:\Proyectos\NodeJS\Peliculas\peliculas-web\productora\productora.js
document.addEventListener('DOMContentLoaded', () => {
    cargarProductoras();
    document.getElementById('formProductora').onsubmit = guardarProductora;
});

async function cargarProductoras() {
    const tbody = document.getElementById('tabla-productoras');
    tbody.innerHTML = '<tr><td colspan="7">Cargando...</td></tr>';
    try {
        const res = await fetch(`${API_URL}/productoras`);
        const productoras = await res.json();
        tbody.innerHTML = productoras.map(p => `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.estado}</td>
                <td>${p.fechaCreacion ? p.fechaCreacion.substring(0,10) : ''}</td>
                <td>${p.fechaActualizacion ? p.fechaActualizacion.substring(0,10) : ''}</td>
                <td>${p.slogan || ''}</td>
                <td>${p.descripcion}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarProductora('${p._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarProductora('${p._id}')">Eliminar</button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="7">Error al cargar productoras</td></tr>';
    }
}

function abrirModalProductora() {
    document.getElementById('modalProductoraLabel').innerText = 'Agregar Productora';
    document.getElementById('productoraId').value = '';
    document.getElementById('nombreProductora').value = '';
    document.getElementById('estadoProductora').value = 'Activo';
    document.getElementById('sloganProductora').value = '';
    document.getElementById('descripcionProductora').value = '';
}

async function guardarProductora(e) {
    e.preventDefault();
    const id = document.getElementById('productoraId').value;
    const nombre = document.getElementById('nombreProductora').value;
    const estado = document.getElementById('estadoProductora').value;
    const slogan = document.getElementById('sloganProductora').value;
    const descripcion = document.getElementById('descripcionProductora').value;
    const datos = { nombre, estado, slogan, descripcion };

    try {
        let res;
        if (id) {
            res = await fetch(`${API_URL}/productoras/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            res = await fetch(`${API_URL}/productoras`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }
        if (res.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalProductora')).hide();
            cargarProductoras();
        } else {
            alert('Error al guardar productora');
        }
    } catch (e) {
        alert('Error de red');
    }
}

async function editarProductora(id) {
    try {
        const res = await fetch(`${API_URL}/productoras/${id}`);
        if (!res.ok) return alert('No se pudo cargar la productora');
        const p = await res.json();
        document.getElementById('modalProductoraLabel').innerText = 'Editar Productora';
        document.getElementById('productoraId').value = p._id;
        document.getElementById('nombreProductora').value = p.nombre;
        document.getElementById('estadoProductora').value = p.estado;
        document.getElementById('sloganProductora').value = p.slogan || '';
        document.getElementById('descripcionProductora').value = p.descripcion;
        new bootstrap.Modal(document.getElementById('modalProductora')).show();
    } catch (e) {
        alert('Error al cargar productora');
    }
}

async function eliminarProductora(id) {
    if (!confirm('¿Seguro que desea eliminar esta productora?')) return;
    try {
        const res = await fetch(`${API_URL}/productoras/${id}`, { method: 'DELETE' });
        if (res.ok) {
            cargarProductoras();
        } else {
            alert('No se pudo eliminar la productora');
        }
    } catch (e) {
        alert('Error de red');
    }
}