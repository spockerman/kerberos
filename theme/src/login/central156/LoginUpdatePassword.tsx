import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import type { KcContext } from "../KcContext";
import type { I18n } from "./i18n";
import { PasswordField } from "./PasswordField";

/** login-update-password.ftl: nova senha e confirmação (ação obrigatória ou iniciada pelo app). */
export default function LoginUpdatePassword(props: PageProps<Extract<KcContext, { pageId: "login-update-password.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { url, messagesPerField, isAppInitiatedAction } = kcContext;
    const { msg, msgStr } = i18n;

    const hasAnyError = messagesPerField.existsError("password", "password-confirm");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasAnyError}
            headerNode={msg("updatePasswordTitle")}
        >
            <form id="kc-passwd-update-form" className="c156-form" noValidate action={url.loginAction} method="post">
                <PasswordField
                    i18n={i18n}
                    id="password-new"
                    name="password-new"
                    label={msgStr("passwordNew")}
                    autoComplete="new-password"
                    autoFocus
                    isInvalid={messagesPerField.existsError("password", "password-confirm")}
                    describedBy={messagesPerField.existsError("password") ? "input-error-password" : undefined}
                />
                {messagesPerField.existsError("password") && (
                    <p id="input-error-password" role="alert" className="c156-error">
                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("password")) }} />
                    </p>
                )}

                <PasswordField
                    i18n={i18n}
                    id="password-confirm"
                    name="password-confirm"
                    label={msgStr("passwordConfirm")}
                    autoComplete="new-password"
                    isInvalid={messagesPerField.existsError("password-confirm")}
                    describedBy={messagesPerField.existsError("password-confirm") ? "input-error-password-confirm" : undefined}
                />
                {messagesPerField.existsError("password-confirm") && (
                    <p id="input-error-password-confirm" role="alert" className="c156-error">
                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("password-confirm")) }} />
                    </p>
                )}

                <label className="c156-check">
                    <input type="checkbox" id="logout-sessions" name="logout-sessions" value="on" />
                    <span>{msg("logoutOtherSessions")}</span>
                </label>

                <input
                    className={kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                    type="submit"
                    value={msgStr("doSubmit")}
                />
                {isAppInitiatedAction && (
                    <button className={kcClsx("kcButtonClass", "kcButtonDefaultClass", "kcButtonBlockClass", "kcButtonLargeClass")} type="submit" name="cancel-aia" value="true">
                        {msg("doCancel")}
                    </button>
                )}
            </form>
        </Template>
    );
}
