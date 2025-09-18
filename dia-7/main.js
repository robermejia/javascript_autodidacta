function crearTiendas() {
    const cantidad = parseInt(document.getElementById('cantidadTiendas').value, 10);
    const container = document.getElementById('tiendasContainer');
    container.innerHTML = '';
    for (let i = 1; i <= cantidad; i++) {
        const tienda = document.createElement('div');
        tienda.className = 'tienda';
        tienda.innerHTML = `
            <label for="nombre${i}">Nombre</label>
            <input type="text" id="nombre${i}" placeholder="Tienda ${i}">
            <label for="ventas${i}">Ventas</label>
            <input type="number" id="ventas${i}" min="0" placeholder="0" value="0" oninput="actualizarResumen()">
            <button onclick="guardarVenta(${i})">Guardar</button>
        `;
        container.appendChild(tienda);
    }
    actualizarResumen();
}
function actualizarResumen() {
    const ventas = [];
    const tiendas = document.querySelectorAll('.tienda');
    tiendas.forEach((tienda, idx) => {
        const venta = parseFloat(tienda.querySelector(`input[type="number"]`).value) || 0;
        ventas.push({ idx, venta });
        tienda.classList.remove('max', 'min');
    });

    if (ventas.length === 0) return;

    const total = ventas.reduce((sum, v) => sum + v.venta, 0);
    const maxVenta = Math.max(...ventas.map(v => v.venta));
    const minVenta = Math.min(...ventas.map(v => v.venta));

    ventas.forEach(v => {
        if (v.venta === maxVenta) tiendas[v.idx].classList.add('max');
        if (v.venta === minVenta) tiendas[v.idx].classList.add('min');
    });

    document.getElementById('resumenVentas').innerHTML = `
        <strong>Resumen de ventas</strong>
        <span>Total: <b>${total}</b></span>
        <span>Mínimo: <b style="color:#e53935">${minVenta}</b></span>
        <span>Máximo: <b style="color:#43a047">${maxVenta}</b></span>
    `;
}

// Inicializa con 3 tiendas
crearTiendas();