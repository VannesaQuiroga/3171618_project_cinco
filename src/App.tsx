// ============================================
// PROYECTO SEMANA 05: Sistema de Configuración UI
// Archivo: App.tsx
// ============================================

import "./App.css";
import { ConfigProvider } from './contexts/ConfigContext';
import { Layout } from './components/Layout/Layout';
import { SettingsPanel } from './components/SettingsPanel/SettingsPanel';
import { Card } from './components/Card/Card';


// ============================================
// DATOS DE EJEMPLO (DOMINIO: AGENCIA DE TURISMO)
// ============================================

const tourPackages = [
  {
    id: '1',
    destination: 'Cartagena',
    guide: 'Juan Pérez',
    duration: '4 días / 3 noches',
  },
  {
    id: '2',
    destination: 'San Andrés',
    guide: 'María López',
    duration: '5 días / 4 noches',
  },
  {
    id: '3',
    destination: 'Eje Cafetero',
    guide: 'Carlos Gómez',
    duration: '3 días / 2 noches',
  },
];

// ============================================
// CONTENIDO PRINCIPAL
// ============================================

const MainContent = () => {
  return (
    <div>
      <h1>Agencia de Turismo</h1>

      <p>
        Esta aplicación demuestra el uso de Context API y Compound Components
        para crear una interfaz configurable.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '16px',
          marginTop: '20px',
        }}
      >
        {tourPackages.map((pkg) => (
          <Card key={pkg.id} variant="elevated">
            <Card.Header>
              <Card.Title>{pkg.destination}</Card.Title>
            </Card.Header>

            <Card.Body>
              <p>Guía turístico: {pkg.guide}</p>
              <p>Duración: {pkg.duration}</p>
            </Card.Body>

            <Card.Footer>
              <Card.Actions>
                <button>Ver paquete</button>
                <button>Reservar</button>
              </Card.Actions>
            </Card.Footer>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============================================
// APLICACIÓN PRINCIPAL
// ============================================

export const App = () => {
  return (
    <ConfigProvider>
      <Layout sidebar={<SettingsPanel />}>
        <MainContent />
      </Layout>
    </ConfigProvider>
  );
};
