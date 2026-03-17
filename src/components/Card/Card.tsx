// ============================================
// PROYECTO SEMANA 05: Sistema de Configuración UI
// Archivo: components/Card/Card.tsx
// ============================================

import {
  createContext,
  useContext,
  type ReactNode,
  type CSSProperties,
} from 'react';
import { useConfig } from '../../contexts/ConfigContext';

// ============================================
// CONTEXT INTERNO
// ============================================

interface CardContextValue {
  variant?: 'default' | 'outlined' | 'elevated';
}

const CardContext = createContext<CardContextValue | undefined>(undefined);

// ============================================
// CARD ROOT
// ============================================

interface CardRootProps {
  children: ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  className?: string;
  style?: CSSProperties;
}

const CardRoot = ({
  children,
  variant = 'default',
  className,
  style,
}: CardRootProps) => {
  const { density } = useConfig();

  const densityPadding = {
    compact: '8px',
    normal: '16px',
    spacious: '24px',
  };

  const variantStyles: Record<string, CSSProperties> = {
    default: {
      border: '1px solid #ddd',
      borderRadius: '8px',
    },
    outlined: {
      border: '2px solid #999',
      borderRadius: '8px',
    },
    elevated: {
      border: '1px solid #ddd',
      borderRadius: '8px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    },
  };

  const cardStyle: CSSProperties = {
    padding: densityPadding[density],
    marginBottom: '16px',
    background: 'white',
    ...variantStyles[variant],
    ...style,
  };

  return (
    <CardContext.Provider value={{ variant }}>
      <div className={className} style={cardStyle}>
        {children}
      </div>
    </CardContext.Provider>
  );
};

// ============================================
// CARD HEADER
// ============================================

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

const CardHeader = ({ children, className }: CardHeaderProps) => {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CARD TITLE
// ============================================

interface CardTitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const CardTitle = ({ children, as: Tag = 'h3' }: CardTitleProps) => {
  return (
    <Tag
      style={{
        margin: 0,
        fontWeight: 600,
      }}
    >
      {children}
    </Tag>
  );
};

// ============================================
// CARD ACTIONS
// ============================================

interface CardActionsProps {
  children: ReactNode;
}

const CardActions = ({ children }: CardActionsProps) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CARD BODY
// ============================================

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

const CardBody = ({ children, className }: CardBodyProps) => {
  return (
    <div className={className} style={{ marginTop: '8px' }}>
      {children}
    </div>
  );
};

// ============================================
// CARD FOOTER
// ============================================

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

const CardFooter = ({ children, className }: CardFooterProps) => {
  return (
    <div
      className={className}
      style={{
        marginTop: '12px',
        borderTop: '1px solid #eee',
        paddingTop: '8px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// COMPOUND COMPONENT EXPORT
// ============================================

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Actions: CardActions,
  Body: CardBody,
  Footer: CardFooter,
});