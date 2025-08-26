import { useState } from "react"
import { usePokemon, usePokemonDetails, useSprite } from "../services/query"
import { ModalPokemon } from "./OpenPokemon"
import { pages } from "next/dist/build/templates/app-page"

export const PagePokemon = () => {
    
    const { data: pokemons, isLoading, error,} = usePokemon()

    const [openModal, setOpenModal] = useState(false)
    const [getPoke, setGetPoke] = useState<string | null>(null)
    
    const {data: pokemonDetails, isLoading: loadingDetail} = usePokemonDetails(getPoke || undefined)

    const urls = pokemons?.map(item => item.url) || []
    const sprite = useSprite(urls)

    if (isLoading) return <p className="text-center justify-center m-5 font-bold ">Carregando lista...</p>
    if (error) return <p>Erro ao carregar lista.</p>

    const handleOpenModal = (url:string) => {
        setGetPoke(url)
        setOpenModal(true)
    }

    const handleCloseModal = () => {
        setOpenModal(false)
        setGetPoke(null)
    }

    return(
        <div className="">
            <h1 className="p-3 font-bold text-3xl text-center bg-red-500 text-shadow-lg">Lista de Pokemons</h1>
            <div className="gap-5 p-10 grid md:grid-cols-3 xl:grid-cols-5 bg-gray-300">
                {sprite.map((query, index) => {
                    if (query.isLoading) return <p key={index}>Carregando sprite...</p>
                    if (query.error) return <p key={index}>Erro no sprite</p>
                    const pokemon = query.data
                    return(
                        <div className="bg-white rounded-md items-center  justify-center text-center shadow-2xl" key={pokemon?.name}>
                            <p className=" bg-red-500 rounded-t-md border-b border-black font-mono">{pokemon?.name}</p>
                            <img className="mx-auto shadow-2xl rounded-md hover:p-2 transition-all" src={pokemon?.sprite} alt="" />
                            <button className="my-3 w-30 rounded-md text-black cursor-pointer transition border-black hover:bg-red-400 font-mono " onClick={() => handleOpenModal(urls[index])}>Detalhes</button>
                        </div>
                    )
                })}
            
                <ModalPokemon isOpen={openModal} onClose={handleCloseModal}>
                    {loadingDetail ? (
                        <p className="text-black">Carregando..</p>
                    ): pokemonDetails ? (
                        <div className="text-black">
                            <div className=" shadow-2xl">
                                <h1 className="text-3xl text-center font-mono hover:p-3 transition-all border-b">{pokemonDetails.name}</h1>
                                <img className="h-60 w-60" src={pokemonDetails.sprites.front_default} alt="" />
                            </div>
                            <div className="text-center my-5">
                                <p className="my-2 bg-blue-300 rounded-md font-sans hover:p-3 transition-all">Weight <br /> {pokemonDetails.weight}</p>
                                <p className="my-2 bg-blue-300 rounded-md font-sans hover:p-3 transition-all">Height <br /> {pokemonDetails.height}</p>
                                <p className="my-2 bg-blue-300 rounded-md font-sans hover:p-3 transition-all">Base Experience <br />{pokemonDetails.base_experience}</p>
                            </div>
                        </div>
                    ):(
                        <p className="text-black">Erro ao Carregar</p>
                    )}
                </ModalPokemon>
            </div>
        </div>
        
    )
}