import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../../kc.gen";

/**
 * Textos do tema central156 (do protótipo de login do 156). Chaves "c156*" são novas;
 * as demais substituem a tradução padrão do Keycloak só neste tema.
 * @see: https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        "pt-BR": {
            c156Subtitle: "Faça login para acessar o Atendimento 156",
            c156Footer: "Acesso restrito a servidores autorizados · Autenticação pela plataforma Kerberos",
            c156Show: "Mostrar",
            c156Hide: "Ocultar",
            c156Languages: "Idioma",
            c156Continue: "Continuar",
            loginAccountTitle: "Bem-vindo",
            usernameOrEmail: "Usuário ou e-mail",
            username: "Usuário",
            password: "Senha",
            doLogIn: "Entrar",
            doForgotPassword: "Esqueci minha senha",
            doRegister: "Primeiro acesso?",
            doSubmit: "Enviar",
            errorTitle: "Algo deu errado",
            backToLogin: "Voltar para o login",
            emailForgotTitle: "Esqueci minha senha",
            rememberMe: "Manter conectado"
        },
        en: {
            c156Subtitle: "Sign in to access Atendimento 156",
            c156Footer: "Access restricted to authorized staff · Authentication by the Kerberos platform",
            c156Show: "Show",
            c156Hide: "Hide",
            c156Languages: "Language",
            c156Continue: "Continue",
            loginAccountTitle: "Welcome",
            usernameOrEmail: "Username or email",
            username: "Username",
            password: "Password",
            doLogIn: "Sign in",
            doForgotPassword: "Forgot my password",
            doRegister: "First access?",
            doSubmit: "Submit",
            errorTitle: "Something went wrong",
            backToLogin: "Back to sign in",
            emailForgotTitle: "Forgot my password",
            rememberMe: "Stay signed in"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
