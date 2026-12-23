import { Suspense, lazy } from "react";
import type { KcContext } from "./KcContext";

// Um tema por sistema (ADR 0007). O JAR leva todos; o Keycloak informa qual está ativo em kcContext.themeName.
// Cada tema é carregado sob demanda para que o CSS de um não vaze para o outro.
const KcPageKerberos = lazy(() => import("./kerberos/KcPageKerberos"));
const KcPageCentral156 = lazy(() => import("./central156/KcPageCentral156"));

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    return (
        <Suspense>
            {kcContext.themeName === "central156" ? <KcPageCentral156 kcContext={kcContext} /> : <KcPageKerberos kcContext={kcContext} />}
        </Suspense>
    );
}
