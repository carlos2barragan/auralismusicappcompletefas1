import { GENEROS_AUDIUS, esGeneroAudius } from "../servicios/generosAudius.js";

describe("catálogo de géneros de Audius", () => {
  it("tiene los 51 géneros y ninguno repetido", () => {
    expect(GENEROS_AUDIUS).toHaveLength(51);
    expect(new Set(GENEROS_AUDIUS.map((g) => g.toLowerCase())).size).toBe(51);
  });

  it("reconoce un género sin importar mayúsculas ni espacios", () => {
    expect(esGeneroAudius("hip-hop/rap")).toBe(true);
    expect(esGeneroAudius("  Drum & Bass ")).toBe(true);
    expect(esGeneroAudius("123123132")).toBe(false);
    expect(esGeneroAudius(null)).toBe(false);
  });
});
