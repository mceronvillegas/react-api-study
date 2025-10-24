import api from "../api/api";

// Definimos el tipo de dato que esperamos recibir
export type Character = {
    id: number;
    name: string;
    species: string;
    image: string;
};

// Creamos una función asíncrona que obtiene personajes
export const getCharacters = async (): Promise<Character[]> => {
    const response = await api.get<{ results: Character[] }>("/character");

    return response.data.results;
}
