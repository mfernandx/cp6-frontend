import mcqueen from '/mcqueen.webp'
export default function Cabecalho(){
    return(
        <>
        <header className='flex justify-center'>

            <section className='block'>
                <h1 className='text-red-500 text-8xl'> McQueen </h1>
                <h2 className='text-6xl'> Lavajato</h2>
            </section>

            <img className='w-80' src={mcqueen}  />

        </header>
        

        
        </>
    )
}