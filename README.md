# Proyecto de Carrito de Postres

Este proyecto es una aplicación web desarrollada con React, TypeScript y Vite. Su propósito es simular una tienda online de postres, donde los usuarios pueden ver una lista de productos, agregarlos a un carrito y simular una compra.

## Características

*   **Listado de postres:** Muestra una variedad de postres con sus nombres, imágenes y precios.
*   **Carrito de compras:** Permite a los usuarios agregar y eliminar postres del carrito.
*   **Confirmación de orden:** Simula el proceso de confirmación de la orden con un resumen de los productos y el total a pagar.

## Ejecución

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1.  **Clona el repositorio:**

    ```bash
    git clone [URL del repositorio]
    ```
2.  **Instala las dependencias:**

    ```bash
    npm install
    ```
3.  **Inicia el servidor de desarrollo:**

    ```bash
    npm run dev
    ```
4.  **Abre el navegador:**

    Abre tu navegador web y visita la dirección que se muestra en la consola después de ejecutar el comando `npm run dev` (normalmente `http://localhost:5173/`).

## Tecnologías utilizadas

*   React
*   TypeScript
*   Vite
*   Tailwind CSS

## Estructura del proyecto

*   `src/`: Contiene el código fuente de la aplicación.
    *   `App.tsx`: Componente principal de la aplicación.
    *   `components/`: Componentes reutilizables.
        *   `card-container.jsx`: Contenedor de las tarjetas de postres.
        *   `product-card.jsx`: Tarjeta individual de un postre.
        *   `cart/`: Componentes relacionados con el carrito de compras.
            *   `button-order.jsx`: Botón para realizar la orden.
            *   `cart-confirmation.jsx`: Componente de confirmación de la orden.
            *   `cart-container.jsx`: Contenedor del carrito de compras.
            *   `cart-item-confirmation.jsx`: Item individual en la confirmación de la orden.
            *   `cart-item.jsx`: Item individual en el carrito de compras.
            *   `order-total.jsx`: Componente que muestra el total de la orden.
    *   `index.css`: Estilos generales de la aplicación.
    *   `main.tsx`: Punto de entrada de la aplicación.
    *   `store/`: Contiene la lógica del store (en este caso, un store simple para el carrito).
        *   `cart.store.js`: Lógica del store del carrito.
    *   `vite-env.d.ts`: Archivo de definición de tipos para Vite.
*   `public/`: Contiene archivos estáticos como imágenes y fuentes.

## Personalización

Puedes personalizar la aplicación modificando los componentes en el directorio `src/components/` y los estilos en `src/index.css`. También puedes agregar nuevos postres modificando el archivo `data.json`.
