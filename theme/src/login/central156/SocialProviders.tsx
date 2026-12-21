import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { clsx } from "keycloakify/tools/clsx";
import { getKcClsx, type ClassKey } from "keycloakify/login/lib/kcClsx";
import type { KcContext } from "../KcContext";
import type { I18n } from "./i18n";

type SocialProvidersProps = {
    kcContext: Extract<KcContext, { pageId: "login.ftl" | "login-username.ftl" }>;
    i18n: I18n;
    classes?: { [key in ClassKey]?: string };
    doUseDefaultCss: boolean;
};

/** Provedores de identidade do realm (login social/IdP), como botões de contorno. */
export function SocialProviders(props: SocialProvidersProps) {
    const { kcContext, i18n, classes, doUseDefaultCss } = props;
    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { social, realm } = kcContext;

    if (!realm.password || social?.providers === undefined || social.providers.length === 0) {
        return null;
    }

    return (
        <div id="kc-social-providers" className={kcClsx("kcFormSocialAccountSectionClass")}>
            <hr />
            <h2>{i18n.msg("identity-provider-login-label")}</h2>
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
    );
}
