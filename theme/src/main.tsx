import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { KcPage, themeNames } from "./kc.gen";

async function bootstrap() {
    // Modo de pré-visualização (npm run dev): abre uma página com dados simulados.
    // Parâmetros da URL: ?theme=central156 &page=login.ftl &erro=1 (simula credenciais inválidas).
    // Em produção o Keycloak injeta window.kcContext.
    if (import.meta.env.DEV && !window.kcContext) {
        const { getKcContextMock } = await import("./login/mock");
        const query = new URLSearchParams(location.search);
        const pageId = (query.get("page") ?? "login.ftl") as "login.ftl";
        const requestedTheme = query.get("theme");
        const themeName = themeNames.find(name => name === requestedTheme) ?? themeNames[0];
        const isCentral = themeName === "central156";
        const hasError = query.get("erro") === "1";

        window.kcContext = getKcContextMock({
            pageId,
            overrides: {
                themeName,
                realm: isCentral ? { displayName: "Central 156", name: "ecitizen" } : { displayName: "Demo", name: "demo" },
                ...(hasError && pageId === "login.ftl"
                    ? {
                          message: { type: "error", summary: "Usuário ou senha inválidos." },
                          messagesPerField: {
                              existsError: () => true,
                              get: () => "Usuário ou senha inválidos.",
                              getFirstError: () => "Usuário ou senha inválidos."
                          }
                      }
                    : {})
            } as never
        });
    }

    createRoot(document.getElementById("root")!).render(
        <StrictMode>
            {!window.kcContext ? <h1>Sem contexto do Keycloak</h1> : <KcPage kcContext={window.kcContext} />}
        </StrictMode>
    );
}

void bootstrap();
