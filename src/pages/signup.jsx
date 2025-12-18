function Signup(){
    return(
        <div className="flex flex-col  items-center bg-yellow-500 justify-center border-4 border-black w-fit ">
            <h1 className="flex font-bold">Signup Page</h1>
            <form>
                <label>First Name<input className="flex rounded-md flex-row items-center justify-center" type="text" placeholder="enterfirstname"/></label>
                <br/>
                <label>Second Name<input className="flex rounded-md flex-row items-center justify-center" type="text" placeholder="entersecondname"/></label>
                <br/>
                <label>Email<input className="flex rounded-md flex-row items-center justify-center" type="email" placeholder="enteremail"/></label>
                <br/>
                <label>Password<input className="flex rounded-md flex-row items-center justify-center" type="password" placeholder="enterpassword"/></label>
                <br/>
                <label>Confirm Password<input className="flex rounded-md flex-row items-center justify-center" type="password" placeholder="ConfirmPassword"/></label>
            </form>
            <div className="py-3">
                <button className="bg-blue-800 rounded-md text-white py-3 px-5 font-medium" type="submit">Submit</button>
            </div>
        </div>
    )
}
export default Signup;
