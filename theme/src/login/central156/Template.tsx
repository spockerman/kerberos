import { useEffect } from "react";
import { clsx } from "keycloakify/tools/clsx";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "../KcContext";
import { brandCentral156 as brand } from "../../brand-central156";

/**
 * Layout de todas as telas de autenticação do 156: fundo azul-escuro em tela cheia, cartão branco
 * com a marca do sistema, título (e subtítulo no login) e rodapé com o crédito da plataforma.
 * Mantém os comportamentos do Template padrão do Keycloakify (idioma, mensagens, "tentar outro
 * método", provedores de identidade e área de informação).
 */
export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        kcContext,
        i18n,
        doUseDefaultCss,
        classes,
        children
    } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
    const { auth, url, message, isAppInitiatedAction, pageId } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", brand.productName);

        const icon = document.createElement("link");
        icon.rel = "icon";
        icon.type = "image/svg+xml";
        icon.href = brand.appIconUrl;
        document.head.appendChild(icon);
        return () => icon.remove();
    }, []);

    useSetClassName({ qualifiedName: "html", className: kcClsx("kcHtmlClass") });
    useSetClassName({ qualifiedName: "body", className: bodyClassName ?? kcClsx("kcBodyClass") });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const showAttemptedUsername = auth !== undefined && auth.showUsername && !auth.showResetCredentials;

    return (
        <div className={clsx("c156-shell", kcClsx("kcLoginClass"))}>
            <main className="c156-main">
                <section className={clsx("c156-card", kcClsx("kcFormCardClass"))} aria-labelledby="kc-page-title">
                    <img className="c156-brand" src={brand.logoUrl} alt={brand.productName} width={240} height={114} />

                    <header className={clsx("c156-header", kcClsx("kcFormHeaderClass"))}>
                        {showAttemptedUsername && (
                            <div id="kc-username" className="c156-attempted-user">
                                <span id="kc-attempted-username">{auth.attemptedUsername}</span>
                                <a id="reset-login" href={url.loginRestartFlowUrl}>
                                    {msg("restartLoginTooltip")}
                                </a>
                            </div>
                        )}
                        <h1 id="kc-page-title" className="c156-title">
                            {headerNode}
                        </h1>
                        {(pageId === "login.ftl" || pageId === "login-username.ftl") && <p className="c156-subtitle">{msg("c156Subtitle")}</p>}
                        {displayRequiredFields && (
                            <p className="c156-hint">
                                <span className="required">*</span> {msg("requiredFields")}
                            </p>
                        )}
                    </header>

                    <div id="kc-content">
                        {displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction) && (
                            <div
                                role={message.type === "error" ? "alert" : "status"}
                                className={clsx("c156-alert", `c156-alert--${message.type}`, kcClsx("kcAlertClass"))}
                            >
                                <span
                                    className={kcClsx("kcAlertTitleClass")}
                                    dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
                                />
                            </div>
                        )}

                        {children}

                        {auth !== undefined && auth.showTryAnotherWayLink && (
                            <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                                <input type="hidden" name="tryAnotherWay" value="on" />
                                <button type="submit" className="c156-link-button" id="try-another-way">
                                    {msg("doTryAnotherWay")}
                                </button>
                            </form>
                        )}

                        {socialProvidersNode}

                        {displayInfo && (
                            <div id="kc-info" className={clsx("c156-info", kcClsx("kcSignUpClass"))}>
                                {infoNode}
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <footer className="c156-footer">
                {enabledLanguages.length > 1 && (
                    <nav className="c156-locales" aria-label={msgStr("c156Languages")}>
                        <ul>
                            {enabledLanguages.map(({ languageTag, label, href }) => (
                                <li key={languageTag}>
                                    <a
                                        href={href}
                                        lang={languageTag}
                                        aria-current={languageTag === currentLanguage.languageTag ? "true" : undefined}
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
                <p>{msg("c156Footer")}</p>
            </footer>
        </div>
    );
}
