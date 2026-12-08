// Forma de los datos de la boda.
// Si en boda.config.ts falta un campo o tiene un tipo incorrecto, TypeScript lo marca.

/** Foto alojada en Cloudinary */
export interface Foto {
    id: string;
    alt: string;
}

export interface Tip {
    titulo: string;
    texto: string;
}

export interface DatosBancarios {
    titular: string;
    banco: string;
    cbu: string;
    alias: string;
}

export interface BodaConfig {
    novios: {
        nombre1: string;
        nombre2: string;
    };

    evento: {
        /** Fecha y hora en ISO, con zona horaria de Argentina (-03:00) */
        fecha: string;
    };

    ceremonia: {
        salon: string;
        barrio: string;
        direccion: string;
        /** URL para el mapa insertado (iframe) */
        mapaEmbedUrl: string;
        /** Link para abrir en Google Maps */
        mapaLink: string;
    };

    historia: {
        fotos: Foto[];
    };

    dressCode: {
        estilo: string;
        ellas: Foto[];
        ellos: Foto[];
        /** Colores en hexadecimal, ej: '#d8c8a8' */
        paleta: string[];
    };

    tips: Tip[];

    regalos: DatosBancarios;

    album: {
        /** Link al álbum compartido: de acá sale el QR y el botón "Abrir el enlace" */
        url: string;
    };

    confirmacion: {
        /** Corte para confirmar. El back también lo valida y es el que decide. */
        fechaLimite: string;
    };

    recordatorio: {
        /**
         * Mensaje de WhatsApp que se envía desde el panel admin.
         * Marcas disponibles (se reemplazan automaticamente):
         *   {nombre}    → nombre de quien confirmó
         *   {novios}    → "Solange y Santiago" (de novios)
         *   {fecha}     → "viernes 17 de septiembre" (de evento.fecha)
         *   {hora}      → "17:00" (de evento.fecha)
         *   {salon}     → "Jano's" (de ceremonia.salon)
         *   {direccion} → dirección del salón (de ceremonia.direccion)
         */
        mensaje: string;
    };

    cloudinary: {
        cloudName: string;
    };
}