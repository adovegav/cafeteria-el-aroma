/* === CONFIGURACION Y DATOS INICIALES === */
const CLAVES = {
    productos: 'cafeteria_productos',
    ventas: 'cafeteria_ventas',
    usuario: 'cafeteria_usuario'
};

const PRODUCTOS_INICIALES = [
    { codigo: 'CAF-001', nombre: 'Café Espresso Doble', categoria: 'Bebidas calientes', precio: 15, stock: 35, descripcion: 'Carga doble de café molido al instante.' },
    { codigo: 'CAF-002', nombre: 'Cappuccino Clásico', categoria: 'Bebidas calientes', precio: 20, stock: 28, descripcion: 'Espresso con leche vaporizada y espuma.' },
    { codigo: 'CAF-003', nombre: 'Café Latte Vainilla', categoria: 'Bebidas calientes', precio: 22, stock: 24, descripcion: 'Espresso suave con leche y esencia de vainilla.' },
    { codigo: 'CAF-004', nombre: 'Mocaccino Artesanal', categoria: 'Bebidas calientes', precio: 24, stock: 18, descripcion: 'Café espresso combinado con cacao boliviano.' },
    { codigo: 'REP-001', nombre: 'Torta de Chocolate', categoria: 'Repostería', precio: 25, stock: 6, descripcion: 'Porción de bizcocho húmedo con ganache.' },
    { codigo: 'SAL-001', nombre: 'Empanada de Queso', categoria: 'Salados', precio: 12, stock: 8, descripcion: 'Empanada horneada con queso criollo.' },
    { codigo: 'SAL-002', nombre: 'Sándwich de Pollo', categoria: 'Salados', precio: 28, stock: 14, descripcion: 'Pan artesanal con pollo desmenuzado y palta.' },
    { codigo: 'BEB-001', nombre: 'Jugo de Naranja Natural', categoria: 'Bebidas frías', precio: 16, stock: 20, descripcion: 'Jugo recién exprimido sin azúcar añadida.' }
];

const VENTAS_INICIALES = [
    { id: 'VTA-108', fecha: '29/11/2026 18:10', cliente: 'Valeria Rojas', codigoProducto: 'BEB-001', producto: 'Jugo de Naranja Natural', cantidad: 3, precioUnitario: 16, total: 48, metodoPago: 'Tarjeta' },
    { id: 'VTA-107', fecha: '29/11/2026 16:50', cliente: 'Diego Morales', codigoProducto: 'CAF-004', producto: 'Mocaccino Artesanal', cantidad: 2, precioUnitario: 24, total: 48, metodoPago: 'QR Simple' },
    { id: 'VTA-106', fecha: '29/11/2026 15:40', cliente: 'Sofía Vargas', codigoProducto: 'SAL-001', producto: 'Empanada de Queso', cantidad: 4, precioUnitario: 12, total: 48, metodoPago: 'Efectivo' },
    { id: 'VTA-105', fecha: '29/11/2026 14:15', cliente: 'Mesa 1', codigoProducto: 'CAF-003', producto: 'Café Latte Vainilla', cantidad: 2, precioUnitario: 22, total: 44, metodoPago: 'QR Simple' },
    { id: 'VTA-104', fecha: '29/11/2026 11:20', cliente: 'Mateo Quispe', codigoProducto: 'SAL-002', producto: 'Sándwich de Pollo', cantidad: 1, precioUnitario: 28, total: 28, metodoPago: 'Efectivo' },
    { id: 'VTA-103', fecha: '29/11/2026 10:05', cliente: 'Lucía Paredes', codigoProducto: 'REP-001', producto: 'Torta de Chocolate', cantidad: 2, precioUnitario: 25, total: 50, metodoPago: 'Tarjeta' },
    { id: 'VTA-102', fecha: '29/11/2026 09:10', cliente: 'Mesa 3', codigoProducto: 'CAF-002', producto: 'Cappuccino Clásico', cantidad: 3, precioUnitario: 20, total: 60, metodoPago: 'QR Simple' },
    { id: 'VTA-101', fecha: '29/11/2026 08:35', cliente: 'Carlos Mendoza', codigoProducto: 'CAF-001', producto: 'Café Espresso Doble', cantidad: 2, precioUnitario: 15, total: 30, metodoPago: 'Efectivo' }
];

/* === UTILIDADES DE ALMACENAMIENTO Y FORMATO === */
function cargarLista(clave, respaldo) {
    try {
        const guardado = localStorage.getItem(clave);
        if (!guardado) {
            guardarLista(clave, respaldo);
            return respaldo.map((item) => ({ ...item }));
        }
        const parsed = JSON.parse(guardado);
        return Array.isArray(parsed) ? parsed : respaldo.map((item) => ({ ...item }));
    } catch {
        return respaldo.map((item) => ({ ...item }));
    }
}

function guardarLista(clave, lista) {
    try {
        localStorage.setItem(clave, JSON.stringify(lista));
    } catch {
        // Ignora errores si el almacenamiento del navegador está bloqueado
    }
}

function formatearBs(monto) {
    return 'Bs. ' + Number(monto).toLocaleString('es-BO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function formatearFechaHoraActual(fechaInput) {
    const ahora = new Date();
    const hora = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');

    if (fechaInput && /^\d{4}-\d{2}-\d{2}$/.test(fechaInput)) {
        const [anio, mes, dia] = fechaInput.split('-');
        return `${dia}/${mes}/${anio} ${hora}:${minutos}`;
    }

    const dia = String(ahora.getDate()).padStart(2, '0');
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    return `${dia}/${mes}/${ahora.getFullYear()} ${hora}:${minutos}`;
}

function crearCelda(contenido, esNegrita = false) {
    const td = document.createElement('td');
    if (esNegrita) {
        const strong = document.createElement('strong');
        strong.textContent = contenido;
        td.appendChild(strong);
    } else {
        td.textContent = contenido;
    }
    return td;
}

function obtenerEstadoStock(stock) {
    if (stock <= 0) {
        return { texto: 'Sin stock', clase: 'estado-bajo' };
    }
    if (stock < 10) {
        return { texto: 'Stock bajo', clase: 'estado-bajo' };
    }
    return { texto: 'Disponible', clase: 'estado-disponible' };
}

function mostrarMensajeFormulario(contenedor, texto) {
    if (!contenedor) return;
    contenedor.textContent = texto;
    contenedor.hidden = !texto;
}

function configurarSesionEnBarraLateral() {
    const etiquetaUsuario = document.querySelector('.usuario-activo');
    const enlaceSalir = document.querySelector('.enlace-salir');

    if (etiquetaUsuario) {
        try {
            const usuario = localStorage.getItem(CLAVES.usuario);
            if (usuario) {
                etiquetaUsuario.textContent = `Usuario: ${usuario}`;
            }
        } catch {
            // Mantiene el usuario por defecto
        }
    }

    if (enlaceSalir) {
        enlaceSalir.addEventListener('click', () => {
            try {
                localStorage.removeItem(CLAVES.usuario);
            } catch {
                // Sin efecto si no hay acceso a almacenamiento
            }
        });
    }
}

/* === INICIALIZADORES POR PAGINA === */
function iniciarLogin() {
    const formulario = document.querySelector('.formulario-login');
    if (!formulario) return;

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const campoUsuario = document.getElementById('usuario');
        const nombreUsuario = campoUsuario ? campoUsuario.value.trim() : '';

        if (!nombreUsuario) return;

        try {
            localStorage.setItem(CLAVES.usuario, nombreUsuario);
        } catch {
            // Continúa aunque el almacenamiento no esté disponible
        }
        window.location.href = 'dashboard.html';
    });
}

function iniciarDashboard() {
    const productos = cargarLista(CLAVES.productos, PRODUCTOS_INICIALES);
    const ventas = cargarLista(CLAVES.ventas, VENTAS_INICIALES);

    const totalVentasBs = ventas.reduce((suma, venta) => suma + Number(venta.total || 0), 0);
    const totalUnidades = ventas.reduce((suma, venta) => suma + Number(venta.cantidad || 0), 0);
    const productosStockBajo = productos.filter((producto) => Number(producto.stock) < 10);

    const valores = {
        'ventas-total': formatearBs(totalVentasBs),
        'ventas-detalle': `${ventas.length} pedidos registrados`,
        'productos-total': String(productos.length),
        'unidades-total': String(totalUnidades),
        'stock-bajo': String(productosStockBajo.length)
    };

    Object.entries(valores).forEach(([clave, texto]) => {
        const elemento = document.querySelector(`[data-metrica="${clave}"]`);
        if (elemento) {
            elemento.textContent = texto;
        }
    });

    const avisoStock = document.querySelector('[data-aviso-stock]');
    if (avisoStock) {
        avisoStock.textContent = '';
        const titulo = document.createElement('strong');
        titulo.textContent = 'Reposición sugerida: ';
        avisoStock.appendChild(titulo);

        if (productosStockBajo.length === 0) {
            avisoStock.appendChild(document.createTextNode('Todos los productos cuentan con stock suficiente.'));
        } else {
            const detalle = productosStockBajo
                .map((p) => `${p.nombre} (${p.stock} unidades restantes)`)
                .join(', ');
            avisoStock.appendChild(document.createTextNode(`${detalle}.`));
        }
    }
}

function iniciarProductos() {
    const tbody = document.querySelector('.tabla-registros tbody');
    if (!tbody) return;

    const productos = cargarLista(CLAVES.productos, PRODUCTOS_INICIALES);
    const filas = productos.map((producto) => {
        const tr = document.createElement('tr');
        const estado = obtenerEstadoStock(Number(producto.stock));

        const celdaEstado = document.createElement('td');
        const badge = document.createElement('span');
        badge.className = `etiqueta-estado ${estado.clase}`;
        badge.textContent = estado.texto;
        celdaEstado.appendChild(badge);

        tr.append(
            crearCelda(producto.codigo),
            crearCelda(producto.nombre),
            crearCelda(producto.categoria),
            crearCelda(formatearBs(producto.precio)),
            crearCelda(String(producto.stock)),
            celdaEstado
        );
        return tr;
    });

    tbody.replaceChildren(...filas);
}

function iniciarRegistrarProducto() {
    const formulario = document.getElementById('form-producto');
    if (!formulario) return;

    const mensaje = document.getElementById('mensaje-formulario');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        mostrarMensajeFormulario(mensaje, '');

        const codigo = document.getElementById('codigo').value.trim().toUpperCase();
        const selectCategoria = document.getElementById('categoria');
        const categoria = selectCategoria.options[selectCategoria.selectedIndex]?.text || '';
        const nombre = document.getElementById('nombre').value.trim();
        const precio = Number(document.getElementById('precio').value);
        const stock = Number(document.getElementById('stock').value);
        const descripcion = document.getElementById('descripcion').value.trim();

        if (!codigo || !selectCategoria.value || !nombre || Number.isNaN(precio) || precio <= 0 || Number.isNaN(stock) || stock < 0) {
            mostrarMensajeFormulario(mensaje, 'Completa todos los campos obligatorios con valores válidos.');
            return;
        }

        const productos = cargarLista(CLAVES.productos, PRODUCTOS_INICIALES);
        const existeCodigo = productos.some((p) => p.codigo.toUpperCase() === codigo);
        if (existeCodigo) {
            mostrarMensajeFormulario(mensaje, `Ya existe un producto registrado con el código ${codigo}.`);
            document.getElementById('codigo').focus();
            return;
        }

        productos.push({ codigo, nombre, categoria, precio, stock, descripcion });
        guardarLista(CLAVES.productos, productos);
        window.location.href = 'productos.html';
    });
}

function iniciarVentas() {
    const tbody = document.querySelector('.tabla-registros tbody');
    if (!tbody) return;

    const ventas = cargarLista(CLAVES.ventas, VENTAS_INICIALES);
    const filas = ventas.map((venta) => {
        const tr = document.createElement('tr');
        tr.append(
            crearCelda(venta.id),
            crearCelda(venta.fecha),
            crearCelda(venta.cliente),
            crearCelda(venta.producto),
            crearCelda(String(venta.cantidad)),
            crearCelda(formatearBs(venta.precioUnitario)),
            crearCelda(formatearBs(venta.total), true),
            crearCelda(venta.metodoPago)
        );
        return tr;
    });

    tbody.replaceChildren(...filas);
}

function iniciarRegistrarVenta() {
    const formulario = document.getElementById('form-venta');
    const selectProducto = document.getElementById('producto');
    const inputCantidad = document.getElementById('cantidad');
    const resumenTotal = document.getElementById('resumen-total');
    const mensaje = document.getElementById('mensaje-formulario');
    if (!formulario || !selectProducto || !inputCantidad) return;

    const productos = cargarLista(CLAVES.productos, PRODUCTOS_INICIALES);

    const opcionInicial = document.createElement('option');
    opcionInicial.value = '';
    opcionInicial.textContent = 'Selecciona un producto del inventario';

    const opciones = productos.map((producto) => {
        const opcion = document.createElement('option');
        opcion.value = producto.codigo;
        opcion.textContent = `${producto.nombre} — ${formatearBs(producto.precio)} (Stock: ${producto.stock})`;
        opcion.disabled = Number(producto.stock) <= 0;
        return opcion;
    });
    selectProducto.replaceChildren(opcionInicial, ...opciones);

    const actualizarTotalEstimado = () => {
        if (!resumenTotal) return;
        const seleccionado = productos.find((p) => p.codigo === selectProducto.value);
        const cantidad = Math.max(1, Number(inputCantidad.value) || 0);
        if (!seleccionado) {
            resumenTotal.textContent = 'Total estimado: Bs. 0,00';
            return;
        }
        resumenTotal.textContent = `Total estimado: ${formatearBs(seleccionado.precio * cantidad)}`;
    };

    selectProducto.addEventListener('change', actualizarTotalEstimado);
    inputCantidad.addEventListener('input', actualizarTotalEstimado);
    actualizarTotalEstimado();

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        mostrarMensajeFormulario(mensaje, '');

        const cliente = document.getElementById('cliente').value.trim();
        const fechaInput = document.getElementById('fecha').value;
        const cantidad = Number(inputCantidad.value);
        const selectPago = document.getElementById('metodo-pago');
        const metodoPago = selectPago.options[selectPago.selectedIndex]?.text || '';
        const producto = productos.find((p) => p.codigo === selectProducto.value);

        if (!cliente || !producto || !selectPago.value || Number.isNaN(cantidad) || cantidad < 1) {
            mostrarMensajeFormulario(mensaje, 'Completa todos los campos requeridos para registrar la venta.');
            return;
        }

        if (cantidad > Number(producto.stock)) {
            mostrarMensajeFormulario(mensaje, `Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stock} unidades.`);
            inputCantidad.focus();
            return;
        }

        producto.stock = Number(producto.stock) - cantidad;
        guardarLista(CLAVES.productos, productos);

        const ventas = cargarLista(CLAVES.ventas, VENTAS_INICIALES);
        const ultimoNumero = ventas.reduce((max, venta) => {
            const numero = Number(String(venta.id).replace('VTA-', ''));
            return Number.isNaN(numero) ? max : Math.max(max, numero);
        }, 100);

        const nuevaVenta = {
            id: `VTA-${ultimoNumero + 1}`,
            fecha: formatearFechaHoraActual(fechaInput),
            cliente,
            codigoProducto: producto.codigo,
            producto: producto.nombre,
            cantidad,
            precioUnitario: producto.precio,
            total: producto.precio * cantidad,
            metodoPago
        };

        ventas.unshift(nuevaVenta);
        guardarLista(CLAVES.ventas, ventas);
        window.location.href = 'ventas.html';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    configurarSesionEnBarraLateral();

    const pagina = document.body.dataset.pagina;
    const inicializadores = {
        login: iniciarLogin,
        dashboard: iniciarDashboard,
        productos: iniciarProductos,
        'registrar-producto': iniciarRegistrarProducto,
        ventas: iniciarVentas,
        'registrar-venta': iniciarRegistrarVenta
    };

    const iniciar = inicializadores[pagina];
    if (iniciar) {
        iniciar();
    }
});
