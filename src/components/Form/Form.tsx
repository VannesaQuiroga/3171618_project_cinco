// ============================================
// PROYECTO SEMANA 05: Sistema de Configuración UI
// Archivo: components/Form/Form.tsx
// ============================================

import { type ReactNode, type FormEvent } from 'react';

// ============================================
// FORM ROOT
// ============================================

interface FormRootProps {
  children: ReactNode;
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
}

const FormRoot = ({ children, onSubmit }: FormRootProps) => {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      {children}
    </form>
  );
};

// ============================================
// FORM FIELD
// ============================================

interface FormFieldProps {
  children: ReactNode;
}

const FormField = ({ children }: FormFieldProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// FORM LABEL
// ============================================

interface FormLabelProps {
  children: ReactNode;
}

const FormLabel = ({ children }: FormLabelProps) => {
  return <label style={{ fontWeight: 'bold' }}>{children}</label>;
};

// ============================================
// FORM INPUT
// ============================================

interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const FormInput = (props: FormInputProps) => {
  return (
    <input
      {...props}
      style={{
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
      }}
    />
  );
};

// ============================================
// FORM ACTIONS
// ============================================

interface FormActionsProps {
  children: ReactNode;
}

const FormActions = ({ children }: FormActionsProps) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        marginTop: '10px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// COMPOUND COMPONENT EXPORT
// ============================================

export const Form = Object.assign(FormRoot, {
  Field: FormField,
  Label: FormLabel,
  Input: FormInput,
  Actions: FormActions,
});