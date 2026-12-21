import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { KcContext } from "../KcContext";
import type { I18n } from "./i18n";

/** login-reset-password.ftl: pede o usuário ou e-mail para enviar o link de redefinição. */
export default function LoginResetPassword(props: PageProps<Extract<KcContext, { pageId: "login-reset-password.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { url, realm, auth, messagesPerField } = kcContext;
    const { msg, msgStr } = i18n;

    const hasFieldError = messagesPerField.existsError("username");
    const label = !realm.loginWithEmailAllowed ? msgStr("username") : !realm.registrationEmailAsUsername ? msgStr("usernameOrEmail") : msgStr("email");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasFieldError}
            headerNode={msg("emailForgotTitle")}
        >
            <p className="c156-instruction">{realm.duplicateEmailsAllowed ? msg("emailInstructionUsername") : msg("emailInstruction")}</p>
            <form id="kc-reset-password-form" className="c156-form" noValidate action={url.loginAction} method="post">
                <div className="c156-field">
                    <label htmlFor="username" className="c156-sr-only">
                        {label}
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        className="c156-input"
                        placeholder={label}
                        autoFocus
                        defaultValue={auth.attemptedUsername ?? ""}
                        aria-invalid={hasFieldError}
                        aria-describedby={hasFieldError ? "input-error-username" : undefined}
                    />
                </div>
                {hasFieldError && (
                    <p id="input-error-username" role="alert" className="c156-error">
                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("username")) }} />
                    </p>
                )}
                <input
                    className={kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                    type="submit"
                    value={msgStr("doSubmit")}
                />
                <p className="c156-links">
                    <a href={url.loginUrl}>{msg("backToLogin")}</a>
                </p>
            </form>
        </Template>
    );
}
