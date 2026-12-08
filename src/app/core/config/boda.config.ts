import { BodaConfig } from '../models/boda-config.model';

// Único lugar donde se cargan los datos de la boda.
// Para cambiar un texto, horario o dato bancario, se toca solo este archivo.

export const BODA_CONFIG: BodaConfig = {
    novios: {
        nombre1: 'Solange',
        nombre2: 'Santiago',
    },

    evento: {
        fecha: '2027-09-17T17:00:00-03:00',
    },

    ceremonia: {
        salon: "Jano's",
        barrio: 'San Telmo, Ciudad Autónoma de Buenos Aires',
        direccion: 'Perú 338, C1067AAH, CABA',
        mapaEmbedUrl: 'https://www.google.com/maps?q=Per%C3%BA+338,+CABA&output=embed',
        mapaLink: 'https://www.google.com/maps/search/?api=1&query=Per%C3%BA+338,+CABA',
    },

    historia: {
        fotos: [
            { id: 'boda/historia/foto-1', alt: 'Foto de ejemplo 1' },
            { id: 'boda/historia/foto-2', alt: 'Foto de ejemplo 2' },
            { id: 'boda/historia/foto-3', alt: 'Foto de ejemplo 3' },
        ],
    },

    dressCode: {
        estilo: 'Elegante sport',
        ellas: [{ id: 'boda/dress-code/ellas-1', alt: 'Ejemplo de vestimenta para ellas' }],
        ellos: [{ id: 'boda/dress-code/ellos-1', alt: 'Ejemplo de vestimenta para ellos' }],
        paleta: ['#d8c8a8', '#a89277', '#7d8a6e', '#4a3b30', '#2b2622'],
    },

    tips: [
        {
            titulo: 'Puntualidad',
            texto: 'La ceremonia empieza a las 17:00 h, te recomendamos llegar 20 minutos antes.',
        },
        { titulo: 'Clima', texto: 'PLACEHOLDER' },
        { titulo: 'Calzado', texto: 'PLACEHOLDER' },
        { titulo: 'Transporte', texto: 'PLACEHOLDER' },
        {
            titulo: 'Fotos',
            texto: 'Durante la ceremonia, disfrutá sin el celular; después nos sacamos fotos.',
        },
    ],

    regalos: {
        titular: 'Solange Daiana Fernandez',
        banco: 'Banco Nacion',
        cbu: '0000000000000000000000',
        alias: 'SOLANGE.BODA',
    },

    album: {
        url: 'https://example.com/album',
    },

    confirmacion: {
        fechaLimite: '2027-08-01T00:00:00-03:00',
    },

    recordatorio: {
        mensaje: '¡Hola {nombre}! Falta una semana para el casamiento de Solange y Santiago. ' +
        "Te esperamos el viernes 17 de septiembre a las 17hs en Jano's (Direccion). " +
        '¡Nos vemos!',
    },

    cloudinary: {
        cloudName: 'lopbw8nw',
    },
};