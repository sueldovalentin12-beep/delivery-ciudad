import { BrandSymbol, Wordmark } from "@/components/logo";

/**
 * Pantalla de bienvenida al abrir la app: verde, con el símbolo que aparece
 * y el nombre debajo. Es solo CSS (sin JavaScript), así se ve desde el primer
 * cuadro y se va sola; vive en el layout, por lo que al navegar dentro de la
 * app no vuelve a aparecer. Con "reducir movimiento" no se muestra.
 */
export function Splash() {
  return (
    <div className="splash" aria-hidden>
      <div className="splash-inner">
        <svg viewBox="0 0 512 512" className="splash-symbol">
          <BrandSymbol />
        </svg>
        <Wordmark className="splash-word" />
      </div>
    </div>
  );
}
