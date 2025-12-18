import { Outlet } from "react-router-dom";
import Navbar from "../../components/navbar";
import Sidebar from "../../dashboard/components/sidebar";


function LayoutPage(){
    return (
        <div className="">
            <Navbar/>
            <div className="">
                <Sidebar/>
                <main className="ml-64 p-4">
                    <Outlet/>
                </main>
            </div>
        </div>
    )
}
export default LayoutPage;

