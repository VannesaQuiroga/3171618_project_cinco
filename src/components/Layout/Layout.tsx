// ============================================
// PROYECTO SEMANA 05: Sistema de Configuración UI
// Archivo: components/Layout/Layout.tsx
// ============================================

import { type ReactNode } from 'react';
import { useConfig } from '../../contexts/ConfigContext';

// ============================================
// LAYOUT PROPS
// ============================================

interface LayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

// ============================================
// LAYOUT COMPONENT
// ============================================

export const Layout = ({ children, sidebar }: LayoutProps) => {
  const { theme, fontSize, density } = useConfig();

  const getFontSizeValue = () => {
    switch (fontSize) {
      case 'small':
        return '14px';
      case 'medium':
        return '16px';
      case 'large':
        return '18px';
    }
  };

  const getPaddingValue = () => {
    switch (density) {
      case 'compact':
        return '8px';
      case 'normal':
        return '16px';
      case 'spacious':
        return '24px';
    }
  };

  return (
    <div
      data-theme={theme}
      style={
        {
          fontSize: getFontSizeValue(),
          '--spacing': getPaddingValue(),
          minHeight: '100vh',
          fontFamily: 'sans-serif',
        } as React.CSSProperties
      }
    >
      <header
        style={{
          padding: '16px',
          borderBottom: '1px solid #ddd',
          fontWeight: 'bold',
        }}
      >
        Sistema de Configuración UI
      </header>

      <main
        style={{
          display: 'flex',
          gap: '20px',
          padding: '20px',
        }}
      >
        {sidebar && (
          <aside
            style={{
              width: '300px',
            }}
          >
            {sidebar}
          </aside>
        )}

        <div style={{ flex: 1 }}>{children}</div>
      </main>
    </div>
  );
};