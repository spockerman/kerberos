import { useIsPasswordRevealed } from "keycloakify/tools/useIsPasswordRevealed";
import type { I18n } from "./i18n";

type PasswordFieldProps = {
    i18n: I18n;
    id: string;
    name: string;
    /** Rótulo e placeholder (o rótulo fica oculto visualmente, mas é lido por leitores de tela) */
    label: string;
    autoComplete: string;
    autoFocus?: boolean;
    isInvalid?: boolean;
    describedBy?: string;
    tabIndex?: number;
};

/** Campo de senha com o botão de texto Mostrar/Ocultar do protótipo. */
export function PasswordField(props: PasswordFieldProps) {
    const { i18n, id, name, label, autoComplete, autoFocus, isInvalid, describedBy, tabIndex } = props;
    const { msg, msgStr } = i18n;

    const { isPasswordRevealed, toggleIsPasswordRevealed } = useIsPasswordRevealed({ passwordInputId: id });

    return (
        <div className="c156-field">
            <label htmlFor={id} className="c156-sr-only">
                {label}
            </label>
            <input
                id={id}
                name={name}
                type="password"
                className="c156-input c156-input--with-action"
                placeholder={label}
                autoComplete={autoComplete}
                autoFocus={autoFocus}
                tabIndex={tabIndex}
                aria-invalid={isInvalid}
                aria-describedby={describedBy}
            />
            <button
                type="button"
                className="c156-field__action"
                aria-controls={id}
                aria-label={msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                onClick={toggleIsPasswordRevealed}
            >
                {msg(isPasswordRevealed ? "c156Hide" : "c156Show")}
            </button>
        </div>
    );
}
