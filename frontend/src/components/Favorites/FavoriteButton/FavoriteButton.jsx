import React, { useState } from "react";
import axios from "axios";

const FavoriteButton = ({ productId }) => {
  // Obtengo el Token del localStorage
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = async () => {
    // 1. Verificar si el usuario está logueado
    if (!token) {
      alert("Debes iniciar sesión para añadir productos a favoritos.");
      return;
    }
    
    setLoading(true);

    try {
      // LLAMADA A LA VARIABLE DE ENTORNO
      const apiUrl = import.meta.env.VITE_BACKEND_URL;
      
      // 2. Usamos la variable en la URL con backticks
      const url = `${apiUrl}/api/favorites`; 

      // Realizar la solicitud POST adjuntando el Token
      const response = await axios.post(
        url,
        {
          id_product: productId,
        },
        {
          headers: {
            // El encabezado Authorization es vital para que Render sepa quién eres
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 201 || response.status === 200) {
        setIsFavorite(true);
        alert("¡Producto añadido a favoritos!");
      }
    } catch (error) {
      console.error("Error al gestionar favoritos:", error.response || error);
      if (error.response && error.response.status === 401) {
        alert(
          "Sesión expirada o no autorizada. Por favor, inicia sesión de nuevo."
        );
      } else {
        alert("Hubo un error en la operación de favoritos.");
      }
    } finally {
      setLoading(false);
    }
  };

  const buttonText = isFavorite ? "❤️ En Favoritos" : "🤍 Añadir a Favoritos";

  return (
    <button onClick={toggleFavorite} disabled={loading}>
      {loading ? "Procesando..." : buttonText}
    </button>
  );
};

export default FavoriteButton;