import { keepPreviousData, useInfiniteQuery, useQueries, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { pokemonResponse } from "../types/pokemonResponse";
import { Pokemon } from "../types/pokemon";
import { pokemonSprite } from "../types/pokemonSprite";

const BASE_URL = "https://pokeapi.co/api/v2/"
const axiosInstance = axios.create({baseURL:BASE_URL})


export function usePokemon(){
    return useQuery({
        queryKey: [`pokemonList`],
        queryFn: async (): Promise<Pokemon[]> => {
            const response = await axiosInstance.get<pokemonResponse>(`pokemon?limit=200&offset=0`)
            return response.data.results
        },
        
    })
}

export function useSprite(urls: string[]){
    return useQueries({
        queries: urls.map((url, index) => ({
            queryKey: ['pokemonDetails', index],
            queryFn: async() => {
                const res = await axios.get<pokemonSprite>(url)
                return {
                    name:res.data.name,
                    sprite:res.data.sprites.front_default
                }
            }
        }))
    })
}

export function usePokemonDetails(url?:string){
    return useQuery({
        queryKey:['pokemonDetails'],
        queryFn: async() => {
            const res = await axios.get(url!)
            return res.data
        },
        enabled:!!url,
    })
}
