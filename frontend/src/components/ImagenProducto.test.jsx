import { fireEvent, render, screen } from "@testing-library/react";
import ImagenProducto from "./ImagenProducto";

test("muestra el logo cuando falta la imagen", () => {
  render(<ImagenProducto src="" alt="Combo negroni" />);
  expect(screen.getByRole("img", { name: "Combo negroni" }).src).toMatch(/\/logoSF\.png$/);
});

test("reemplaza una imagen rota por el logo", () => {
  render(<ImagenProducto src="https://ejemplo.com/imagen-rota.jpg" alt="Combo negroni" />);
  const imagen = screen.getByRole("img", { name: "Combo negroni" });
  fireEvent.error(imagen);
  expect(imagen.src).toMatch(/\/logoSF\.png$/);
});
