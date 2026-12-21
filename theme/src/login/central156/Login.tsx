import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { clsx } from "keycloakify/tools/clsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import type { KcContext } from "../KcContext";
import type { I18n } from "./i18n";
import { PasswordField } from "./PasswordField";

/** login.ftl: usuário e senha, "Esqueci minha senha" e, se o realm permitir, "Primeiro acesso?". */
export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField, enableWebAuthnConditionalUI, authenticators } =
        kcContext;
    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);
    const webAuthnButtonId = "authenticateWebAuthnButton";
    useScript({ webAuthnButtonId, kcContext, i18n });

    const hasFieldError = messagesPerField.existsError("username", "password");
    const canRegister = realm.password && realm.registrationAllowed && !registrationDisabled;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasFieldError}
            headerNode={msg("loginAccountTitle")}
            socialProvidersNode={
                realm.password && social?.providers !== undefined && social.providers.length !== 0 ? (
                    <div id="kc-social-providers" className={kcClsx("kcFormSocialAccountSectionClass")}>
                        <hr />
                        <h2>{msg("identity-provider-login-label")}</h2>
                        <ul className={kcClsx("kcFormSocialAccountListClass", social.providers.length > 3 && "kcFormSocialAccountListGridClass")}>
                            {social.providers.map(provider => (
                                <li key={provider.alias}>
                                    <a id={`social-${provider.alias}`} className={kcClsx("kcFormSocialAccountListButtonClass")} href={provider.loginUrl}>
                                        {provider.iconClasses && <i className={clsx(kcClsx("kcCommonLogoIdP"), provider.iconClasses)} aria-hidden="true" />}
                                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(provider.displayName) }} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null
            }
        >
            <div id="kc-form">
                <div id="kc-form-wrapper">
                    {realm.password && (
                        <form
                            id="kc-form-login"
                            className="c156-form"
                            noValidate
                            onSubmit={() => {
                                setIsLoginButtonDisabled(true);
                                return true;
                            }}
                            action={url.loginAction}
                            method="post"
                        >
                            {!usernameHidden && (
                                <div className="c156-field">
                                    <label htmlFor="username" className="c156-sr-only">
                                        {!realm.loginWithEmailAllowed ? msg("username") : !realm.registrationEmailAsUsername ? msg("usernameOrEmail") : msg("email")}
                                    </label>
                                    <input
                                        tabIndex={2}
                                        id="username"
                                        name="username"
                                        type="text"
                                        className="c156-input"
                                        placeholder={
                                            !realm.loginWithEmailAllowed ? msgStr("username") : !realm.registrationEmailAsUsername ? msgStr("usernameOrEmail") : msgStr("email")
                                        }
                                        defaultValue={login.username ?? ""}
                                        autoFocus
                                        autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                        aria-invalid={hasFieldError}
                                        aria-describedby={hasFieldError ? "input-error" : undefined}
                                    />
                                </div>
                            )}

                            <PasswordField
                                i18n={i18n}
                                id="password"
                                name="password"
                                label={msgStr("password")}
                                autoComplete="current-password"
                                tabIndex={3}
                                isInvalid={hasFieldError}
                                describedBy={hasFieldError ? "input-error" : undefined}
                            />

                            {hasFieldError && (
                                <p id="input-error" role="alert" className="c156-error">
                                    <span dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.getFirstError("username", "password")) }} />
                                </p>
                            )}

                            {realm.rememberMe && !usernameHidden && (
                                <label className="c156-check">
                                    <input tabIndex={5} id="rememberMe" name="rememberMe" type="checkbox" defaultChecked={!!login.rememberMe} />
                                    <span>{msg("rememberMe")}</span>
                                </label>
                            )}

                            <input type="hidden" id="id-hidden-input" name="credentialId" value={auth.selectedCredential} />
                            <input
                                tabIndex={7}
                                disabled={isLoginButtonDisabled}
                                className={kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                                name="login"
                                id="kc-login"
                                type="submit"
                                value={msgStr("doLogIn")}
                            />

                            {(realm.resetPasswordAllowed || canRegister) && (
                                <p className="c156-links">
                                    {realm.resetPasswordAllowed && (
                                        <a tabIndex={6} href={url.loginResetCredentialsUrl}>
                                            {msg("doForgotPassword")}
                                        </a>
                                    )}
                                    {realm.resetPasswordAllowed && canRegister && <span className="c156-links__divider" aria-hidden="true" />}
                                    {canRegister && (
                                        <a tabIndex={8} href={url.registrationUrl}>
                                            {msg("doRegister")}
                                        </a>
                                    )}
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
