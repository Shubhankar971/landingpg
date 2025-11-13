import React from 'react'


export default function Button({ children, variant='solid', ...props }){
const base = 'inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-orange/40'
const solid = 'bg-orange text-black shadow-md hover:brightness-95'
const ghost = 'border border-white/10 bg-white/2 hover:bg-white/4'
return (
<button className={`${base} ${variant==='ghost'?ghost:solid}`} {...props}>{children}</button>
)
}