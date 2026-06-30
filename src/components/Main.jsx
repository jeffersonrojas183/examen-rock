import React from 'react'

function Main() {
    return (
        <main className="container">
            <div className="row justify-content-center align-items-center g-2">
                <div className="col-sm-12 col-md-6 p-4">
                    <h2 className="h2 ">Para los que les gusta el rock...</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid, mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem, ea animi blanditiis recusandae! Ratione voluptatum molestiae adipisci.</p>
                </div>
                <div className="col-sm-12 col-md-6 p-4">
                    <img className='guitarra  img-fluid rounded-circle d-block mx-auto' src="../assets/01.jpg" alt=""  />
                </div>
            </div>

            <div className="row justify-content-center align-items-center g-2">
                <div className="col-sm-12 col-md-6 p-4 order-sm-0 order-md-1">
                    <h2 className="h2 ">Nosotros te saludamos!</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid, mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem, ea animi .</p>
                </div>
                <div className="col-sm-12 col-md-6 p-4 order-sm-1 order-md-0">
                    <img className=" guitarra2  img-fluid rounded-circle d-block mx-auto" src="{../assets/02.jpg}" alt="" />
                </div>
            </div>

            <div className="row justify-content-center align-items-center g-2">
                <div className="col-sm-12 col-md-6 p-4">
                    <h2 className="h2 ">Lo mejor del Rock!</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid, mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem, ea animi blanditiis .</p>
                </div>
                <div className=" col-sm-12 col-md-6 p-4 order-sm-1 order-md-0">
                    <img className="guitarra3  img-fluid rounded-circle d-block mx-auto" src="{../assets/03.jpg}" alt="" />
                </div>
            </div>
        </main>
    )
}

export default Main