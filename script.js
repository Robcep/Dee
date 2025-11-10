// Array de objetos con los datos de tus promociones
const promociones = [
    {
        id: 1,
        titulo: "Curso: Marketing Digital Pro",
        descripcion: "Aprende las últimas estrategias de marketing en redes sociales y SEO.",
        tipo: "Curso Online",
        vigencia: "Hasta el 31 de Diciembre",
        url: "https://tumarca.com/link-afiliado-marketing-pro" // **IMPORTANTE: Aquí va tu link de afiliado/promoción**
    },
    {
        id: 2,
        titulo: "Marca X: Descuento en Herramientas",
        descripcion: "Obtén un 20% de descuento en todas las herramientas de la Marca X.",
        tipo: "Marca / Producto",
        vigencia: "Solo esta semana",
        url: "https://tumarca.com/link-afiliado-marca-x-herramientas"
    },
    {
        id: 3,
        titulo: "Guía PDF: Creación de Contenido Viral",
        descripcion: "Una guía paso a paso para hacer que tu contenido sea compartido masivamente.",
        tipo: "Guía / Taller",
        vigencia: "Por tiempo limitado (GRATIS)",
        url: "https://tumarca.com/link-afiliado-guia-viral"
    }
    // Añade más objetos de promoción aquí
];

// Función para crear el HTML de una tarjeta de promoción
function crearTarjetaPromocion(promo) {
    const card = document.createElement('div');
    card.classList.add('promocion-card');
    card.setAttribute('data-id', promo.id);

    // Contenido HTML de la tarjeta
    card.innerHTML = `
        <h3>${promo.titulo}</h3>
        <p class="descripcion">${promo.descripcion}</p>
        <p class="tipo">Tipo: <strong>${promo.tipo}</strong></p>
        <p class="vigencia">Vigencia: ${promo.vigencia}</p>
        <a href="${promo.url}" target="_blank" class="btn-oferta">¡Ver Oferta Exclusiva!</a>
    `;

    return card;
}

// Función principal para cargar todas las promociones
function cargarPromociones() {
    const container = document.getElementById('promociones-container');

    // Mapear el array de promociones para crear el elemento de la tarjeta para cada una
    promociones.forEach(promo => {
        const tarjeta = crearTarjetaPromocion(promo);
        container.appendChild(tarjeta);
    });
}

// Ejecutar la función cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', cargarPromociones);