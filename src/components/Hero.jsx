import React from 'react'

function Hero() {
    return (
        <section className="hero container fondo-hero d-flex justify-content-around align-items-center">
            <div className=" px-5  d-flex flex-column justify-content-center ">
                <h1 className="display-3 fw-bolder  text-white text-center mb-0 sombra-texto">One Page Wonder</h1>
                <h2 className="display-5 text-white text-center mb-0 sombra-texto">Rock para todos</h2>
                <buttom className="fs-6 ancho-boton w-25 btn btn-primary rounded text-black mt-5 d-block m-auto text-white fw-bolder" href="#">Leer
                    más</buttom>
            </div>
        </section>
    )
}

export default Hero