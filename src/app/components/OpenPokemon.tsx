import { all } from "axios"
import { OnePokemon } from "../types/OnePokemon"


export function ModalPokemon({isOpen, onClose, children}:OnePokemon){
    if(!isOpen) return null

    return(
        <div className="fixed left-0 right-0 top-0 bottom-0 flex justify-center item-center bg-black/90">
            <div className="bg-white p-6 max-w-screen max-h-screen relative rounded-md">
                <button onClick={onClose} className="absolute top-2 right-2  text-red-600 cursor-pointer">X</button>
                {children}
            </div>
        </div>
    )
}