import axios from "axios";

// Creamos una instancia de Axios con la URL base de la API
const api = axios.create({
    baseURL: "https://rickandmortyapi.com/api"
});

export default api;