/** Lo que el front ENVÍA al back al sugerir una canción */
export interface CancionRequest {
    nombre: string;
    cancion: string;
    artista: string;
    link?: string;

    /** Honeypot: campo oculto anti-bots */
    sitioWeb?: string;
}

/** Lo que el back DEVUELVE (lo usa el panel admin) */
export interface Cancion extends Omit<CancionRequest, 'sitioWeb'> {
    _id: string;
    createdAt: string;
}