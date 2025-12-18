function Sidebar(){
    return(
        <aside className="w-64 bg-black-900 text-white hidden md:flex flex-col">
               <div className="p-6 text-2xl font-bold border-b border-gray-700">
                <div className="p-6 text-2xl font-bold border-b border-gray-700">
                    Dashboard
                </div>
            <ul>
                <li><Link to="./dashboard.jsx">Dashboard</Link></li>
                <li><Link to="./Widgets.jsx">Widgets</Link></li>
                <li><Link to="./pagelayout.jsx"></Link>Page Layout</li>
                <li><Link to="./sidebarlayout.jsx">Sidebar Layout</Link></li>
                <li><Link to="./basicuielements.jsx">Basic Ui elements</Link></li>
                <li><Link to="./advancedelements.jsx">Advanced Elements</Link></li>
                <li><Link to="./formelements.jsx">Form Elements Tables</Link></li>
                <li><Link to="./tables.jsx">Tables</Link></li>
                <li><Link to="./editors.jsx">Editors</Link></li>
                <li><Link to="./charts">Charts</Link></li>
                <li><Link to="./maps">Maps</Link></li>
            </ul>
                </div>
        </aside>
      
    )
}
export default Sidebar;