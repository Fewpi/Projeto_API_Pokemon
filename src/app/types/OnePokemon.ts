import React from "react"

export type OnePokemon = {
    isOpen: boolean,  
    onClose: () => void,
    children: React.ReactNode
}