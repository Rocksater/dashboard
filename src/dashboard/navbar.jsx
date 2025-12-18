function Navigationbar(){
    return(
        <div className="flex space-x-8 items-center">
            <ul>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">Home</Link></li>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">Services</Link></li>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">About</Link></li>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">Contact Us</Link></li>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">Documentation</Link></li>
                <li className="text-gray-700 hover:text-blue-600 font-medium"><Link to="">Portfolio</Link></li>
            </ul>
            <div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-Ig hover:bg-blue-700">
                    Login
                </button>
            </div>
        </div>
    )
}
export default Navigationbar;