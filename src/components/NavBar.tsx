import { Link } from "react-router-dom";

function NavBar() {
    return(
        <div className="fixed top-0 left-0 w-full bg-white flex justify-center p-2">
            <div className="w-2/3 flex justify-between items-center border-b-1 border-gray-400">
                <div className="lhs">
                    <div>
                        <h2 id="nameMain" className="m-2 p-2 font-medium text-2xl italic"><Link to="/">Akshay Srivastava</Link></h2>
                    </div>
                </div>
                <div className="rhs">
                    <div className="flex">                    
                        <h2 className="m-2 p-2 font-medium"><Link to="/blog">Blog</Link></h2>
                        <h2 className="m-2 p-2 font-medium"><Link to="/bookshelf">Bookshelf</Link></h2>
                        <h2 className="m-2 p-2 font-medium"><Link to="/papershelf">Papershelf</Link></h2>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NavBar;