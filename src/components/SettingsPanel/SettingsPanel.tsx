// ============================================
// PROYECTO SEMANA 05: Sistema de Configuración UI
// Archivo: components/SettingsPanel/SettingsPanel.tsx
// ============================================

import { type ReactNode } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import { Card } from '../Card/Card';

// ============================================
// THEME SELECTOR
// ============================================

const ThemeSelector = () => {
  const { theme, setTheme } = useConfig();

  return (
    <Card>
      <Card.Header>
        <Card.Title> Tema</Card.Title>
      </Card.Header>

      <Card.Body>
        <label>
          <input
            type="radio"
            checked={theme === 'light'}
            onChange={() => setTheme('light')}
          />
          Claro
        </label>

        <label>
          <input
            type="radio"
            checked={theme === 'dark'}
            onChange={() => setTheme('dark')}
          />
          Oscuro
        </label>

        <label>
          <input
            type="radio"
            checked={theme === 'system'}
            onChange={() => setTheme('system')}
          />
          Sistema
        </label>

        <p>Actual: {theme}</p>
      </Card.Body>
    </Card>
  );
};

// ============================================
// FONT SIZE SELECTOR
// ============================================

const FontSizeSelector = () => {
  const { fontSize, setFontSize } = useConfig();

  return (
    <Card>
      <Card.Header>
        <Card.Title> Tamaño de Texto</Card.Title>
      </Card.Header>

      <Card.Body>
        <button onClick={() => setFontSize('small')}>Pequeño</button>
        <button onClick={() => setFontSize('medium')}>Mediano</button>
        <button onClick={() => setFontSize('large')}>Grande</button>

        <p>Tamaño actual: {fontSize}</p>
      </Card.Body>
    </Card>
  );
};

// ============================================
// DENSITY SELECTOR
// ============================================

const DensitySelector = () => {
  const { density, setDensity } = useConfig();

  return (
    <Card>
      <Card.Header>
        <Card.Title>📐 Densidad</Card.Title>
      </Card.Header>

      <Card.Body>
        <button onClick={() => setDensity('compact')}>Compacto</button>
        <button onClick={() => setDensity('normal')}>Normal</button>
        <button onClick={() => setDensity('spacious')}>Espaciado</button>

        <p>Densidad actual: {density}</p>
      </Card.Body>
    </Card>
  );
};

// ============================================
// NOTIFICATION SETTINGS
// ============================================

const NotificationSettings = () => {
  const { notifications, setNotification } = useConfig();

  return (
    <Card>
      <Card.Header>
        <Card.Title>🔔 Notificaciones</Card.Title>
      </Card.Header>

      <Card.Body>
        <label>
          <input
            type="checkbox"
            checked={notifications.email}
            onChange={(e) =>
              setNotification('email', e.target.checked)
            }
          />
          Email
        </label>

        <label>
          <input
            type="checkbox"
            checked={notifications.push}
            onChange={(e) =>
              setNotification('push', e.target.checked)
            }
          />
          Push
        </label>

        <label>
          <input
            type="checkbox"
            checked={notifications.sound}
            onChange={(e) =>
              setNotification('sound', e.target.checked)
            }
          />
          Sonido
        </label>
      </Card.Body>
    </Card>
  );
};

// ============================================
// RESET BUTTON
// ============================================

const ResetSettings = () => {
  const { reset } = useConfig();

  return (
    <button onClick={reset}>
      Restaurar valores por defecto
    </button>
  );
};

// ============================================
// SETTINGS PANEL PRINCIPAL
// ============================================

export const SettingsPanel = () => {
  return (
    <div className="settings-panel">
      <h2> Configuración</h2>

      <ThemeSelector />
      <FontSizeSelector />
      <DensitySelector />
      <NotificationSettings />
      <ResetSettings />
    </div>
  );
};