import { useState } from 'react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        className={compact ? 'sidebar-item pwa-install-btn' : 'btn btn-secondary pwa-install-btn-inline'}
        onClick={() => void install()}
      >
        <span className="pwa-install-icon" aria-hidden="true">
          📲
        </span>
        <span>Nainstalovat aplikaci</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          className={compact ? 'sidebar-item pwa-install-btn' : 'btn btn-secondary pwa-install-btn-inline'}
          onClick={() => setShowIOSGuide(true)}
        >
          <span className="pwa-install-icon" aria-hidden="true">
            📲
          </span>
          <span>Přidat na plochu (iOS)</span>
        </button>

        {showIOSGuide && (
          <div
            className="modal-backdrop open"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
          >
            <div className="modal pwa-ios-modal" role="dialog" aria-modal="true" aria-labelledby="iosInstallHeading">
              <div className="modal-header">
                <h3 id="iosInstallHeading">Instalace na iPhone / iPad</h3>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Zavřít"
                >
                  &times;
                </button>
              </div>
              <div className="info-section">
                <ol className="pwa-ios-steps">
                  <li>
                    Klepni na ikonu <strong>Sdílet</strong> v liště Safari.
                  </li>
                  <li>
                    Posuň nabídku dolů a zvol <strong>Přidat na plochu</strong>.
                  </li>
                  <li>
                    Potvrď tlačítkem <strong>Přidat</strong> — Školní Portál pak pojede i offline.
                  </li>
                </ol>
                <div className="privacy-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setShowIOSGuide(false)}
                  >
                    Rozumím
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
