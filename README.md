# Proyecto Semana 05 – Sistema de Configuración UI

Aplicación desarrollada con **React + TypeScript + Vite** que demuestra el uso de:

- Context API
- Custom Hooks
- Compound Components
- Persistencia con LocalStorage
- Layout configurable

La aplicación simula una **Agencia de Turismo**, donde se muestran paquetes turísticos en tarjetas y el usuario puede cambiar configuraciones de la interfaz.

---

# Tecnologías utilizadas

- React
- TypeScript
- Vite
- Context API
- CSS
- LocalStorage

---

# Estructura del proyecto
│
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
│
├── src
│ │
│ ├── main.tsx
│ ├── App.tsx
│ ├── App.css
│ ├── index.css
│ │
│ ├── contexts
│ │ └── ConfigContext.tsx
│ │
│ ├── hooks
│ │ └── useLocalStorage.ts
│ │
│ └── components
│ │
│ ├── Layout
│ │ └── Layout.tsx
│ │
│ ├── Card
│ │ └── Card.tsx
│ │
│ ├── Form
│ │ └── Form.tsx
│ │
│ └── SettingsPanel
│ └── SettingsPanel.tsx


---

# Funcionalidades

### Configuración de Tema
Permite cambiar el tema de la aplicación:

- Light
- Dark
- System

---

### Tamaño de Texto
El usuario puede ajustar el tamaño del texto:

- Small
- Medium
- Large

---

### Densidad de interfaz
Permite cambiar el espacio entre elementos:

- Compact
- Normal
- Spacious

---

### Notificaciones
Configuración de:

- Email
- Push
- Sonido

---

### Persistencia
Las configuraciones se guardan en **LocalStorage**, por lo que se mantienen incluso después de recargar la página.

---

# Ejemplo de uso del componente Card

```tsx
<Card>
  <Card.Header>
    <Card.Title>Paquete a Cartagena</Card.Title>
  </Card.Header>

  <Card.Body>
    <p>Duración: 5 días</p>
    <p>Precio: $1.200.000</p>
  </Card.Body>

  <Card.Footer>
    <Card.Actions>
      <button>Reservar</button>
      <button>Ver paquete</button>
    </Card.Actions>
  </Card.Footer>
</Card>
Instalación del proyecto

Instalar dependencias

pnpm install

Ejecutar servidor de desarrollo

pnpm dev

Abrir en el navegador

http://localhost:5173