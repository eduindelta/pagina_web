// Espera a que todo el HTML esté cargado para ejecutar el script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. VARIABLES Y ELEMENTOS ---
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const cartCounter = document.getElementById('cart-counter');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotal = document.getElementById('cart-total');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // Carga el carrito desde localStorage o inicialízalo como un array vacío
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- 2. FUNCIONES ---

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
        } else {
            cart.forEach(product => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-details">
                        <h4>${product.name}</h4>
                        <p>$${product.price} x ${product.quantity}</p>
                    </div>
                    <button class="cart-item-remove" data-id="${product.id}">Eliminar</button>
                `;
                cartItemsContainer.appendChild(cartItem);
                total += product.price * product.quantity;
            });
        }
        
        cartTotal.innerText = `$${total.toFixed(2)}`;
        cartCounter.innerText = cart.reduce((sum, product) => sum + product.quantity, 0);
    }
    
    function addProductToCart(id, name, price) {
        const existingProduct = cart.find(product => product.id === id);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        
        saveCart();
        renderCart();
    }
    
    function removeProductFromCart(id) {
        cart = cart.filter(product => product.id !== id);
        saveCart();
        renderCart();
    }


    // --- 3. EVENT LISTENERS ---

    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.classList.add('open');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('open');
        }
    });

    addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        
        // --- INICIO DE LA ANIMACIÓN ---
        for (let i = 0; i < 6; i++) {
            // Creamos una partícula
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Le damos una posición aleatoria de destino
            const x = (Math.random() - 0.5) * 150;
            const y = (Math.random() - 0.5) * 150;
            particle.style.setProperty('--x', `${x}px`);
            particle.style.setProperty('--y', `${y}px`);
            
            // La añadimos al botón y la borramos cuando termina la animación
            button.appendChild(particle);
            setTimeout(() => {
                button.removeChild(particle);
            }, 700);
        }
        // --- FIN DE LA ANIMACIÓN ---

        const card = button.closest('.product-card');
        const id = card.dataset.productId;
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        addProductToCart(id, name, price);
    });
});

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('cart-item-remove')) {
            const id = e.target.dataset.id;
            removeProductFromCart(id);
        }
    });

    // --- 4. INICIALIZACIÓN ---
    // Renderiza el carrito al cargar la página por si había algo guardado
    renderCart();
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- CÓDIGO DEL CARRITO QUE YA TIENES ---
    // ...
    // --- FIN DEL CÓDIGO DEL CARRITO ---


    // --- LÓGICA PARA EL MODAL DE DETALLES ---

    // 1. Define los datos de tus productos
    // La clave (ej. '001') debe coincidir con el data-product-id de tu HTML
    const productDetails = {
        '001': {
            name: "Combo tarjeta Madre Zsus + Procesador + 16GB Ram",
            description: "Un combo de alto rendimiento ideal para gaming y productividad. Incluye una tarjeta madre Zsus, un procesador de última generación y 16GB de RAM DDR4.",
            price: 125.00,
            image: "imagenes/zsus.png" // La ruta a la imagen de tu producto
        },
        '002': {
            name: "Combo tarjeta Madre Mougol + Procesador + 16GB Ram (2X8)",
            description: "Potencia y estabilidad para tu PC. Este combo Mougol ofrece un rendimiento excepcional con su procesador de múltiples núcleos y memoria RAM dual-channel.",
            price: 125.00,
            image: "imagenes/mougol.png"
        },
        '003': {
            name: "SSD Patriot Burst Elite 240G",
            description: "Acelera el arranque de tu sistema y la carga de aplicaciones con este SSD de 240GB. Compatible con PC y MAC.",
            price: 25.00,
            image: "imagenes/ssd240.png"
        },
        '004': {
            name: "SSD Patriot Burst Elite 480G",
            description: "Más espacio y más velocidad. El SSD de 480GB te permite almacenar tus juegos y archivos importantes con tiempos de acceso ultra rápidos.",
            price: 45.00,
            image: "imagenes/ssd480.png"
        },
        '005': {
            name: "Pasta Termica Arctic MX-4 8g con espatula High Performance",
            description: "Maximiza el rendimiento térmico de tu equipo con la Arctic MX-4, una pasta térmica de alta calidad diseñada para entusiastas del hardware y profesionales. Su fórmula avanzada a base de carbono garantiza una conductividad térmica excepcional, manteniendo tus componentes frescos incluso bajo cargas intensas.",
            price: 18.00,
            image: "imagenes/pastatermica8g.png"
        }
        // ...Añade aquí los detalles de tus otros productos
    };


    // 2. Selecciona los elementos del DOM
    const detailsModal = document.getElementById('details-modal');
    const closeDetails = document.getElementById('close-details');
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');

    // Elementos dentro del modal que actualizaremos
    const modalImg = document.getElementById('modal-img');
    const modalName = document.getElementById('modal-name');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');


    // 3. Añade los Event Listeners
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;
            const details = productDetails[productId];

            if (details) {
                // Rellena el modal con la información del producto
                modalImg.src = details.image;
                modalImg.alt = details.name;
                modalName.innerText = details.name;
                modalDescription.innerText = details.description;
                modalPrice.innerText = `$${details.price.toFixed(2)}`;

                // Muestra el modal
                detailsModal.classList.add('open');
            }
        });
    });

    // Función para cerrar el modal
    function closeModal() {
        detailsModal.classList.remove('open');
    }

    closeDetails.addEventListener('click', closeModal);

    // Cierra el modal si se hace clic en el fondo oscuro
    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) {
            closeModal();
        }
    });

});