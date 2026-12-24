import { describe, expect, it } from "vitest";

import { TRANSLATIONS } from "./index";
import { translateBackendError } from "./backendErrors";

const LOGIN_ERROR_PT =
  "Este vídeo exige login. Entre na conta no Chrome, Edge, Firefox ou outro navegador neste computador e tente de novo.";

describe("translateBackendError", () => {
  it("translates video login error into every locale", () => {
    expect(translateBackendError(LOGIN_ERROR_PT, TRANSLATIONS["pt-BR"])).toBe(
      LOGIN_ERROR_PT,
    );
    expect(
      translateBackendError(LOGIN_ERROR_PT, TRANSLATIONS["pt-PT"]),
    ).toContain("início de sessão");
    expect(translateBackendError(LOGIN_ERROR_PT, TRANSLATIONS.en)).toContain(
      "requires sign-in",
    );
    expect(translateBackendError(LOGIN_ERROR_PT, TRANSLATIONS.es)).toContain(
      "requiere iniciar sesión",
    );
    expect(translateBackendError(LOGIN_ERROR_PT, TRANSLATIONS.fr)).toContain(
      "nécessite une connexion",
    );
  });

  it("translates prefixed errors while preserving detail", () => {
    const raw =
      "Não foi possível ler este vídeo: ERROR: Did not get any data blocks";
    expect(translateBackendError(raw, TRANSLATIONS.en)).toBe(
      "Could not read this video: ERROR: Did not get any data blocks",
    );
    expect(translateBackendError(raw, TRANSLATIONS.fr)).toBe(
      "Impossible de lire cette vidéo : ERROR: Did not get any data blocks",
    );
  });

  it("translates gallery errors and passes unknown errors through", () => {
    expect(
      translateBackendError(
        "Post não encontrado ou perfil privado.",
        TRANSLATIONS.en,
      ),
    ).toBe("Post not found or profile is private.");
    expect(translateBackendError("Custom error", TRANSLATIONS.en)).toBe(
      "Custom error",
    );
  });
});
