import React from "react";
import { Default_header } from "./default_header";
import Button from "../atome/Button/Button";
import Logo from "../atome/Logo/Logo";
import Input from "../atome/Input/Input";
function Headers(props){
      const {
        slogan,

  } = { ...Default_header, ...props };
    return(
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Logo
                    src="/Logo1.png"
                    className="style-logo" 
                ></Logo>
                <a className="navbar-brand" href="#">{slogan}</a>
                {/* Button paramétrable */}
                <Button
                className = "navbar-toggler" 
                type = "button"
                toggled ={true}
                >
                    <span className="navbar-toggler-icon"></span>
                </Button>
                
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                    <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="#">Home</a>
                    </li>
                </ul>
                <form className="d-flex" role="search">
                    {/* Input  */}
                    <Input 
                    className="form-control me-2"
                    type="search"
                    placeholder ="Search"
                    />
                    {/* <input className="form-control me-2" type="search" placeholder="Search"/> */}
                    {/* Button exemple seach avant et aprés architecture atomique  */}
                    <Button 
                    className="btn btn-outline-success"
                    type="submit"
                    >
                        Search
                    </Button>
                    {/* <button className="btn btn-outline-success" type="submit">Search</button> */}
                </form>
                </div>
            </div>
            </nav>
        </div>
    )
}
export default Headers;