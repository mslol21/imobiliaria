import { ImageResponse } from "next/og";

export const alt = "Imóveis em Guaianases e Zona Leste de São Paulo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
        width: "100%", height: "100%", padding: 84, background: "#0f2734",
        color: "#fff", fontSize: 70,
      }}>
        <div style={{ display: "flex", width: 120, height: 8, background: "#fb923c", marginBottom: 38 }} />
        <div style={{ display: "flex", fontSize: 38, color: "#fdba74" }}>VITRINE DE IMÓVEIS</div>
        <div style={{ display: "flex", marginTop: 26 }}>Guaianases e Zona Leste</div>
        <div style={{ display: "flex", fontSize: 34, color: "#e2e8f0", marginTop: 30 }}>Comprar • Alugar • Conhecer opções</div>
      </div>
    ),
    size,
  );
}
