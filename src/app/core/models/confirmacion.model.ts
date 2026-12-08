// Restricciones alimentarias posibles.
// IMPORTANTE: tienen que coincidir EXACTAMENTE con las del DTO del back.
export const RESTRICCIONES = [
    'vegetariano',
    'vegano',
    'celiaco',
    'diabetes',
    'alergias'
] as const;

// Tipo derivado del array: 'vegetariano' | 'vegano' | ... | 'alergias'
export type Restriccion = (typeof RESTRICCIONES)[number];

// Texto que ve el invitado al lado de cada contador
export const ETIQUETAS_RESTRICCION: Record<Restriccion, string> = {
    vegetariano: 'Vegetariano',
    vegano: 'Vegano',
    celiaco: 'Celíaco',
    diabetes: 'Diabetes',
    alergias: 'Alergias',
};

/** Cuántas personas del grupo tienen cada restricción. Ej: { vegetariano: 1, vegano: 0, ... } */
export type ContadoresRestricciones = Record<Restriccion, number>;

/** Valor inicial del formulario: todos los contadores en 0 */
export const RESTRICCIONES_EN_CERO: ContadoresRestricciones = {
    vegetariano: 0,
    vegano: 0,
    celiaco: 0,
    diabetes: 0,
    alergias: 0,
};

/** Lo que el front ENVÍA al back al confirmar */
export interface ConfirmacionRequest {
    nombre: string;
    apellidoOGrupo: string;
    telefono: string;
    asiste: boolean;

    // Solo si asiste === true (si no asiste, no se envían)
    cantidadPersonas?: number;
    restricciones?: ContadoresRestricciones;
    /** Obligatorio solo si restricciones incluye 'alergias' */
    detalleAlergias?: string;
    
    mensaje?: string;

    /** true cuando el invitado aceptó actualizar una confirmación existente */
    reemplazar?: boolean;

    /** Honeypot: campo oculto. Una persona lo deja vacío, un bot lo completa. */
    sitioWeb?: string;
}

/** Lo que el back DEVUELVE (lo usa el panel admin) */
export interface Confirmacion extends Omit<ConfirmacionRequest, 'reemplazar' | 'sitioWeb' | 'cantidadPersonas' | 'restricciones'> {
    _id: string;
    telefono: string;
    cantidadPersonas: number;
    restricciones: ContadoresRestricciones;
    createdAt: string;
    updatedAt: string;
}

/** Respuesta de POST /confirmaciones */
export interface RespuestaConfirmacion {
    accion: 'creada' | 'actualizada';
    confirmacion: Confirmacion;
}