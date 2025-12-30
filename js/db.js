/* =============================================================================
   BASE DE DATOS DE KURAMA DIGITAL
   Instrucciones:
   - Para agregar productos, copia un bloque { ... }, pégalo y cambia los datos.
   - Usa los nombres exactos de tus fotos en la carpeta images/
=============================================================================
*/

const productosDB = [
    // === PAPELERÍA ===
    {
        categoria: "papeleria",
        nombre: "Agendas 2025",
        imagen: "images/AGENDAS 2.jpg",
        descripcion: "Agendas personalizadas tapa dura.",
        mensaje: "Hola, quiero info sobre Agendas"
    },
    {
        categoria: "papeleria",
        nombre: "Anillados",
        imagen: "images/ANILLADOS 2.jpg",
        descripcion: "Encuadernación de apuntes y libros.",
        mensaje: "Hola, quiero info sobre Anillados"
    },
    {
        categoria: "papeleria",
        nombre: "Block de Notas",
        imagen: "images/BLOCK DE NOTAS 2.jpg",
        descripcion: "Ideales para tomar apuntes rápidos.",
        mensaje: "Hola, quiero info sobre Block de Notas"
    },
    {
        categoria: "papeleria",
        nombre: "Tarjetas Personales",
        imagen: "images/TARJETAS PERSONALES 2.jpg",
        descripcion: "Presentación profesional para tu marca.",
        mensaje: "Hola, quiero info sobre Tarjetas Personales"
    },
    {
        categoria: "papeleria",
        nombre: "Diplomas",
        imagen: "images/DIPLOMA.jpg",
        descripcion: "Certificados y diplomas impresos.",
        mensaje: "Hola, quiero info sobre Diplomas"
    },

    // === EVENTOS ===
    {
        categoria: "eventos",
        nombre: "Decoración Cumple",
        imagen: "images/cumple2.jpg",
        descripcion: "Ambientación temática para fiestas.",
        mensaje: "Hola, quiero info sobre Decoración"
    },
    {
        categoria: "eventos",
        nombre: "Letras 3D",
        imagen: "images/LETRAS 3D.jpg",
        descripcion: "Letras corpóreas con nombre.",
        mensaje: "Hola, quiero info sobre Letras 3D"
    },
    {
        categoria: "eventos",
        nombre: "Toppers Stitch",
        imagen: "images/TOPPERS STITCH.jpg",
        descripcion: "Adornos para tortas temáticos.",
        mensaje: "Hola, quiero info sobre Toppers"
    },
    {
        categoria: "eventos",
        nombre: "Souvenirs Bautismo",
        imagen: "images/SOUVENIR BAUTISMO.jpg",
        descripcion: "Recuerdos delicados para eventos.",
        mensaje: "Hola, quiero info sobre Souvenirs"
    },
    {
        categoria: "eventos",
        nombre: "Estampitas",
        imagen: "images/TARJETA BAUTISMO.jpg",
        descripcion: "Tarjetas de invitación y recuerdo.",
        mensaje: "Hola, quiero info sobre Estampitas"
    },
    {
        categoria: "eventos",
        nombre: "Libritos Colorear",
        imagen: "images/LIBRITOS FERIA.jpg",
        descripcion: "Souvenir original para los chicos.",
        mensaje: "Hola, quiero info sobre Libritos"
    },
    {
        categoria: "eventos",
        nombre: "Regalería",
        imagen: "images/REGALERIA 2.jpg",
        descripcion: "Detalles personalizados para regalar.",
        mensaje: "Hola, quiero info sobre Regalería"
    },

    // === STICKERS (CATEGORÍA NUEVA) ===
    {
        categoria: "stickers",
        nombre: "Stickers Temáticos",
        imagen: "images/STICKERS HARRY POTTER.jpg",
        descripcion: "Resistentes al agua.",
        mensaje: "Hola, quiero info sobre Stickers Temáticos"
    },
    {
        categoria: "stickers",
        nombre: "Stickers para Marca",
        imagen: "images/STICKERS NEGOCIO.jpg",
        descripcion: "Cierre de bolsa y packaging.",
        mensaje: "Hola, quiero info sobre Stickers de Marca"
    },
    {
        categoria: "stickers",
        nombre: "Stickers Variados",
        imagen: "images/STICKERS HP.jpg",
        descripcion: "Calcos de diferentes tamaños.",
        mensaje: "Hola, quiero info sobre Stickers Variados"
    },
    {
        categoria: "stickers",
        nombre: "Stickers Gaucho",
        imagen: "images/STICKER GAUCHO.jpg",
        descripcion: "Diseños tradicionales para el mate.",
        mensaje: "Hola, quiero info sobre Stickers Gaucho"
    },
    {
        categoria: "stickers",
        nombre: "Stickers Personalizados",
        imagen: "images/STICKERS PERSONALIZADOS.jpg",
        descripcion: "Tu logo o diseño hecho calco.",
        mensaje: "Hola, quiero info sobre Stickers Personalizados"
    },

    // === PUBLICIDAD ===
    {
        categoria: "publicidad",
        nombre: "Cartelería",
        imagen: "images/CARTELERIA 2.jpg",
        descripcion: "Carteles comerciales.",
        mensaje: "Hola, quiero info sobre Cartelería"
    },
    {
        categoria: "publicidad",
        nombre: "Folletería",
        imagen: "images/FOLLETERIA 2.jpg",
        descripcion: "Volantes publicitarios.",
        mensaje: "Hola, quiero info sobre Folletos"
    },
    {
        categoria: "publicidad",
        nombre: "Trípticos",
        imagen: "images/TRIPTICOS FOLLETOS.jpg",
        descripcion: "Menús y folletos plegados.",
        mensaje: "Hola, quiero info sobre Trípticos"
    },
    {
        categoria: "publicidad",
        nombre: "Almanaques",
        imagen: "images/ALMANAQUES.jpg",
        descripcion: "Calendarios corporativos.",
        mensaje: "Hola, quiero info sobre Almanaques"
    }
];

// --- LISTA DE SERVICIOS ---
const serviciosDB = [
    {
        categoria: "redes",
        nombre: "Gestión de Redes",
        descripcion: "Community Manager para tu negocio.",
        imagen: "images/GESTION.jpg",
        boton: "Cotizar"
    },
    {
        categoria: "redes",
        nombre: "Pack Emprendedor",
        descripcion: "Solución rápida para tu feed.",
        imagen: "images/EMPRENDEDOR-SIN-TIEMPO.jpg",
        boton: "Ver Planes"
    },
    {
        categoria: "branding",
        nombre: "Identidad Visual",
        descripcion: "Logo, paleta de colores y manual.",
        imagen: "images/KuramaFlyer5.png",
        boton: "Cotizar"
    },
    {
        categoria: "diseno",
        nombre: "Diseño Gráfico",
        descripcion: "Piezas gráficas a medida (Carteles, Banners).",
        imagen: "images/CARTELERIA.jpg",
        boton: "Cotizar"
    },
    {
        categoria: "diseno",
        nombre: "Impresiones",
        descripcion: "Impresiones láser y tinta.",
        imagen: "images/IMPRESIONES VARIAS.jpg",
        boton: "Consultar"
    }
];