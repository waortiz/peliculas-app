document.addEventListener('DOMContentLoaded', () => {
    cargarMedia();
    cargarSelectsMedia();
    document.getElementById('formMedia').onsubmit = guardarMedia;
});

async function cargarMedia() {
    const tbody = document.getElementById('tabla-media');
    tbody.innerHTML = '<tr><td colspan="8">Cargando...</td></tr>';
    try {
        const res = await fetch(`${API_URL}/medias`);
        const media = await res.json();
        tbody.innerHTML = media.map(m => `
            <tr>
                <td>${m.serial}</td>
                <td>${m.titulo}</td>
                <td>${m.anioEstreno}</td>
                <td>${m.tipo.nombre || ''}</td>
                <td>${m.genero.nombre || ''}</td>
                <td>${m.director.nombres || ''}</td>
                <td>${m.productora.nombre || ''}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarMedia('${m._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarMedia('${m._id}')">Eliminar</button>
                </td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="8">Error al cargar media</td></tr>';
    }
}

function abrirModalMedia() {
    document.getElementById('modalMediaLabel').innerText = 'Agregar Media';
    document.getElementById('mediaId').value = '';
    document.getElementById('serialMedia').value = '';
    document.getElementById('tituloMedia').value = '';
    document.getElementById('sinopsisMedia').value = '';
    document.getElementById('urlMedia').value = '';
    document.getElementById('imagenMedia').value = '';
    document.getElementById('anioEstrenoMedia').value = '';
    document.getElementById('tipoMedia').value = '';
    document.getElementById('generoMedia').value = '';
    document.getElementById('directorMedia').value = '';
    document.getElementById('productoraMedia').value = '';
    cargarSelectsMedia();
}

async function cargarSelectsMedia() {
    await Promise.all([
        cargarSelect(`${API_URL}/tipos`, 'tipoMedia', 'nombre'),
        cargarSelect(`${API_URL}/generos`, 'generoMedia', 'nombre', g => g.estado === 'Activo'),
        cargarSelect(`${API_URL}/directores`, 'directorMedia', 'nombres', d => d.estado === 'Activo'),
        cargarSelect(`${API_URL}/productoras`, 'productoraMedia', 'nombre', p => p.estado === 'Activo')
    ]);
}

async function cargarSelect(url, selectId, labelField, filterFn) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Cargando...</option>';
    try {
        const res = await fetch(url);
        let items = await res.json();
        if (filterFn) items = items.filter(filterFn);
        select.innerHTML = '<option value="">Seleccione...</option>' +
            items.map(i => `<option value="${i._id}">${i[labelField]}</option>`).join('');
    } catch {
        select.innerHTML = '<option value="">Error</option>';
    }
}

async function guardarMedia(e) {
    e.preventDefault();
    const id = document.getElementById('mediaId').value;
    const datos = {
        serial: document.getElementById('serialMedia').value,
        titulo: document.getElementById('tituloMedia').value,
        sinopsis: document.getElementById('sinopsisMedia').value,
        url: document.getElementById('urlMedia').value,
        imagen: document.getElementById('imagenMedia').value,
        anioEstreno: document.getElementById('anioEstrenoMedia').value,
        tipo: document.getElementById('tipoMedia').value,
        genero: document.getElementById('generoMedia').value,
        director: document.getElementById('directorMedia').value,
        productora: document.getElementById('productoraMedia').value
    };

    try {
        let res;
        if (id) {
            res = await fetch(`${API_URL}/medias/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        } else {
            res = await fetch(`${API_URL}/medias`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
        }
        if (res.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalMedia')).hide();
            cargarMedia();
        } else {
            alert('Error al guardar media');
        }
    } catch (e) {
        alert('Error de red');
    }
}

async function editarMedia(id) {
    try {
        const res = await fetch(`${API_URL}/medias/${id}`);
        if (!res.ok) return alert('No se pudo cargar la media');
        const m = await res.json();
        document.getElementById('modalMediaLabel').innerText = 'Editar Media';
        document.getElementById('mediaId').value = m._id;
        document.getElementById('serialMedia').value = m.serial;
        document.getElementById('tituloMedia').value = m.titulo;
        document.getElementById('sinopsisMedia').value = m.sinopsis;
        document.getElementById('urlMedia').value = m.url;
        document.getElementById('imagenMedia').value = m.imagen;
        document.getElementById('anioEstrenoMedia').value = m.anioEstreno;
        await cargarSelectsMedia();
        document.getElementById('tipoMedia').value = m.tipo;
        document.getElementById('generoMedia').value = m.genero;
        document.getElementById('directorMedia').value = m.director;
        document.getElementById('productoraMedia').value = m.productora;
        new bootstrap.Modal(document.getElementById('modalMedia')).show();
    } catch (e) {
        alert('Error al cargar media');
    }
}

async function eliminarMedia(id) {
    if (!confirm('¿Seguro que desea eliminar esta media?')) return;
    try {
        const res = await fetch(`${API_URL}/medias/${id}`, { method: 'DELETE' });
        if (res.ok) {
            cargarMedia();
        } else {
            alert('No se pudo eliminar la media');
        }
    } catch (e) {
        alert('Error de red');
    }
}