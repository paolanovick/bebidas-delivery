import { useState } from "react";

const LOGO = `${process.env.PUBLIC_URL}/logoSF.png`;

export default function ImagenProducto({ src, alt, ...props }) {
  const [imagenFallida, setImagenFallida] = useState(null);
  const imagen = typeof src === "string" ? src.trim() : "";
  const usarLogo = !imagen || imagenFallida === imagen;

  return (
    <img
      {...props}
      src={usarLogo ? LOGO : imagen}
      alt={alt}
      onError={() => {
        if (!usarLogo) setImagenFallida(imagen);
      }}
    />
  );
}
