import { Link } from "react-router-dom";


function Header() {
    return(
        <header className="header">
            <div className="Logo">
                梨园
            </div>
            <nav>
                <Link to="/">园区介绍</Link>
                <Link to="/products">产品介绍</Link>
            </nav>
        </header>
    );
}

export default Header;