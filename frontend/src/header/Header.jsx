import './Header.css';

function Header(){
    return(
        <>

            <div className="container">
                <div class="row">
                    <div className="col-sm-2" id="headerItem">
                        <p>Prvi</p>
                    </div>
                    <div className="col-sm-2" id="headerItem">
                        <p>Drugi</p>
                    </div>
                    <div className="col-sm-2" id="headerItem">
                        <p>Treci</p>
                    </div>
                </div>
            </div>
        </>
        

    );
}

export default Header