import { createGetKcContextMock } from "keycloakify/login/KcContext";
import type { KcContextExtension, KcContextExtensionPerPage } from "./KcContext";
import { themeNames, kcEnvDefaults } from "../kc.gen";

/** Contexto simulado para pré-visualizar o tema sem um Keycloak rodando. O tema vem de `?theme=` (main.tsx). */
export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension: {
        themeName: themeNames[0],
        properties: { ...kcEnvDefaults }
    } satisfies KcContextExtension,
    kcContextExtensionPerPage: {} satisfies KcContextExtensionPerPage,
    overrides: {
        realm: { displayName: "Demo", name: "demo" },
        locale: {
            currentLanguageTag: "pt-BR",
            // Igual ao realm golden: só pt-BR e en
            supported: [
                { languageTag: "pt-BR", label: "Português (Brasil)", url: "?kc_locale=pt-BR" },
                { languageTag: "en", label: "English", url: "?kc_locale=en" }
            ]
        }
    },
    overridesPerPage: {}
});
