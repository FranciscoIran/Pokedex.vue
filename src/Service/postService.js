
import { Post } from "@/models/Post";

const API_BASE_URL = 'https://pokeapi.co/api/v2/';

export class PostService {
    async getAllPost() {
        try {
            //interar e igual a percorrer
            //fetch e usado para requisicoes http
            //await siginifica que essa funcao e uma promise
            const response = await fetch(`${API_BASE_URL}/post`);
            const data = await response.json();
            const post = data.map(dto => Post.fromDTO(dto));
            return post;
        } catch (error) {
            console.log(error);
        }
    }
}
//exportando a instacia dessa classe
export default new PostService();

