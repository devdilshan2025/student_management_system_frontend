import { Link } from "react-router-dom";

function Navbar() {
    return (
        <>
            <div className="container">
                <header className="d-flex justify-content-center py-3">
                    <ul className="nav nav-pills">
                        <li className="nav-item">
                            {/* <a href="#" className="nav-link active" aria-current="page">Home</a> */}
                            <Link to ="/home" className="nav-link">Home</Link>
                        </li> <li className="nav-item">
                            {/* <a href="#" className="nav-link">Features</a> */}
                            <Link to ="/add" className="nav-link">Add</Link>
                        </li> <li className="nav-item">
                            {/* <a href="#" className="nav-link">Pricing</a> */}
                            <Link to ="/update" className="nav-link">Update</Link>
                        </li> <li className="nav-item">
                            {/* <a href="#" className="nav-link">FAQs</a> */}
                             <Link to ="/delete" className="nav-link">Delete</Link>
                        </li> <li className="nav-item">
                            {/* <a href="#" className="nav-link">About</a> */}
                            <Link to ="/search" className="nav-link">Search</Link>
                        </li> </ul> </header> </div>
        </>
    )
}
export default Navbar;