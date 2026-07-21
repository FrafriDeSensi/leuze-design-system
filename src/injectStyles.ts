import tokensCss from './tokens/tokens.css?inline';
import buttonCss from './components/Button.css?inline';
import graySurfaceCss from './components/GraySurface.css?inline';
import typographyCss from './components/Typography.css?inline';

let injected = false;

/**
 * Inietta il CSS del design system direttamente nel <head> del documento
 * al momento in cui il pacchetto viene importato per la prima volta.
 * Questo evita di dover chiedere a chi consuma il pacchetto (es. Figma Make)
 * di ricordarsi un import CSS separato — che in pratica viene spesso
 * dimenticato o non gestito correttamente dal bundler del consumer.
 */
export function injectLeuzeStyles(): void {
  if (injected || typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.setAttribute('data-leuze-design-system', 'true');
  style.textContent = [tokensCss, buttonCss, graySurfaceCss, typographyCss].join('\n');
  document.head.appendChild(style);
  injected = true;
}

// Effetto collaterale automatico: appena qualcuno fa
// `import { Button } from '@leuzeelecronics/design-system'`, questo gira subito.
injectLeuzeStyles();
