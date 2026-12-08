// Restricciones alimentarias posibles.
// IMPORTANTE: tienen que coincidir EXACTAMENTE con las del DTO del back.
export const RESTRICCIONES = [
    'carnivoro',
    'vegetariano',
    'vegano',
    'celiaco',
    'diabetes',
    'alergias'
] as const;

// Tipo derivado del array: 'vegetariano' | 'vegano' | ... | 'alergias'
export type Restriccion = (typeof RESTRICCIONES)[number];

// Texto que ve el invitado en cada opción del formulario
export const ETIQUETAS_RESTRICCION: Record<Restriccion, string> = {
    carnivoro: 'Carnívoro',
    vegetariano: 'Vegetariano',
    vegano: 'Vegano',
    celiaco: 'Celíaco',
    diabetes: 'Diabetes',
    alergias: 'Alergias',
};

/** Lo que el front ENVÍA al back al confirmar */
export interface ConfirmacionRequest {
    nombre: string;
    apellidoOGrupo: string;
    telefono: string;
    asiste: boolean;

    // Solo si asiste === true (si no asiste, no se envían)
    cantidadPersonas?: number;
    restricciones?: Restriccion[];
    /** Obligatorio solo si restricciones incluye 'alergias' */
    detalleAlergias?: string;
    
    mensaje?: string;

    /** true cuando el invitado aceptó actualizar una confirmación existente */
    reemplazar?: boolean;

    /** Honeypot: campo oculto. Una persona lo deja vacío, un bot lo completa. */
    sitioWeb?: string;
}

/** Lo que el back DEVUELVE (lo usa el panel admin) */
export interface Confirmacion extends Omit<ConfirmacionRequest, 'reemplazar' | 'sitioWeb'> {
    _id: string;
    createdAt: string;
    updatedAt: string;
}