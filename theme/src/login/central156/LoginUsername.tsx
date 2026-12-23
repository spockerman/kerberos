import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useScript } from "keycloakify/login/pages/LoginUsername.useScript";
import type { KcContext } from "../KcContext";
import type { I18n } from "./i18n";
import { SocialProviders } from "./SocialProviders";

/**
 * login-username.ftl: primeiro passo do login com Organizations (identity-first). Pede só o usuário ou
 * e-mail; o Keycloak decide o próximo passo (senha aqui, ou o IdP/LDAP da prefeitura pelo domínio do e-mail).
 */
export default function LoginUsername(props: PageProps<Extract<KcContext, { pageId: "login-username.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { realm, url, usernameHidden, login, registrationDisabled, messagesPerField, enableWebAuthnConditionalUI, authenticators } = kcContext;
    const { msg, msgStr } = i18n;

    const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
    const webAuthnButtonId = "authenticateWebAuthnButton";
    useScript({ webAuthnButtonId, kcContext, i18n });

    const hasFieldError = messagesPerField.existsError("username");
    const canRegister = realm.password && realm.registrationAllowed && !registrationDisabled;
    const label = !realm.loginWithEmailAllowed ? msgStr("username") : !realm.registrationEmailAsUsername ? msgStr("usernameOrEmail") : msgStr("email");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasFieldError}
            headerNode={msg("loginAccountTitle")}
            socialProvidersNode={<SocialProviders kcContext={kcContext} i18n={i18n} classes={classes} doUseDefaultCss={doUseDefaultCss} />}
        >
            <div id="kc-form">
                <div id="kc-form-wrapper">
                    {realm.password && (
                        <form
                            id="kc-form-login"
                            className="c156-form"
                            noValidate
                            onSubmit={() => {
                                setIsSubmitDisabled(true);
                                return true;
                            }}
                            action={url.loginAction}
                            method="post"
                        >
                            {!usernameHidden && (
                                <div className="c156-field">
                                    <label htmlFor="username" className="c156-sr-only">
                                        {label}
                                    </label>
                                    <input
                                        tabIndex={2}
                                        id="username"
                                        name="username"
                                        type="text"
                                        className="c156-input"
                                        placeholder={label}
                                        defaultValue={login.username ?? ""}
                                        autoFocus
                                        autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                        aria-invalid={hasFieldError}
                                        aria-describedby={hasFieldError ? "input-error" : undefined}
                                    />
                                </div>
                            )}
                            {hasFieldError && (
                                <p id="input-error" role="alert" className="c156-error">
                                    <span dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("username")) }} />
                                </p>
                            )}

                            {realm.rememberMe && !usernameHidden && (
                                <label className="c156-check">
                                    <input tabIndex={3} id="rememberMe" name="rememberMe" type="checkbox" defaultChecked={!!login.rememberMe} />
                                    <span>{msg("rememberMe")}</span>
                                </label>
                            )}

                            <input
                                tabIndex={4}
                                disabled={isSubmitDisabled}
                                className={kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                                name="login"
                                id="kc-login"
                                type="submit"
                                value={msgStr("c156Continue")}
                            />

                            {canRegister && (
                                <p className="c156-links">
                                    <a tabIndex={6} href={url.registrationUrl}>
                                        {msg("doRegister")}
                                    </a>
                                </p>
                            )}
                        </form>
                    )}
                </div>
            </div>
            {enableWebAuthnConditionalUI && (
                <>
                    <form id="webauth" action={url.loginAction} method="post">
                        <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                        <input type="hidden" id="authenticatorData" name="authenticatorData" />
                        <input type="hidden" id="signature" name="signature" />
                        <input type="hidden" id="credentialId" name="credentialId" />
                        <input type="hidden" id="userHandle" name="userHandle" />
                        <input type="hidden" id="error" name="error" />
                    </form>
                    {authenticators !== undefined && authenticators.authenticators.length !== 0 && (
                        <form id="authn_select" className={kcClsx("kcFormClass")}>
                            {authenticators.authenticators.map((authenticator, i) => (
                                <input key={i} type="hidden" name="authn_use_chk" readOnly value={authenticator.credentialId} />
                            ))}
                        </form>
                    )}
                    <input
                        id={webAuthnButtonId}
                        type="button"
                        className={kcClsx("kcButtonClass", "kcButtonDefaultClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                        value={msgStr("passkey-doAuthenticate")}
                    />
                </>
            )}
        </Template>
    );
}
