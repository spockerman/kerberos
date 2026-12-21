import { Suspense, lazy } from "react";
import type { ClassKey } from "keycloakify/login";
import DefaultPage from "keycloakify/login/DefaultPage";
import type { KcContext } from "../KcContext";
import { useI18n } from "./i18n";
import Template from "./Template";
import Login from "./Login";
import LoginUsername from "./LoginUsername";
import LoginResetPassword from "./LoginResetPassword";
import LoginUpdatePassword from "./LoginUpdatePassword";
import "./central156.css";

const UserProfileFormFields = lazy(() => import("keycloakify/login/UserProfileFormFields"));

/**
 * Tema do sistema Central 156 (ADR 0007). Páginas próprias: login (usuário e senha), login-username (1º passo com Organizations), recuperação e atualização de senha.
 * Erro, informação, verificação de e-mail e as demais usam o componente padrão do Keycloakify com o
 * Template e o CSS do 156. doUseDefaultCss=false: o CSS do PatternFly não é carregado.
 */
export default function KcPageCentral156(props: { kcContext: KcContext }) {
    const { kcContext } = props;
    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "login.ftl":
                        return <Login kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />;
                    case "login-username.ftl":
                        return <LoginUsername kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />;
                    case "login-reset-password.ftl":
                        return <LoginResetPassword kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />;
                    case "login-update-password.ftl":
                        return <LoginUpdatePassword kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />;
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classes}
                                Template={Template}
                                doUseDefaultCss={false}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={true}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

/** Classes extras por chave do Keycloak. A própria chave (ex.: .kcInputClass) também vira classe CSS. */
const classes = {
    kcButtonPrimaryClass: "c156-btn c156-btn--primary",
    kcButtonDefaultClass: "c156-btn c156-btn--secondary",
    kcInputClass: "c156-input",
    kcLabelClass: "c156-label",
    kcInputErrorMessageClass: "c156-error",
    kcCheckboxInputClass: "c156-check-input"
} satisfies { [key in ClassKey]?: string };
