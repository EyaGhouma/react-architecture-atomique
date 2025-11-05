import React from "react";
import './footer.css';
import { ICON_BRANDS_CLASSNAMES } from "../defaults/icon_default";
import Icon from "../atome/Icon/Icon";
import Link from "../atome/Link/Link";
function Footer(props){
    const {
        socialList,
        linkList
    }={...props}
    return(
        <footer>
            <div className="footerContainer">
            <div className="socialIcons">
                {
                    socialList.map((item)=> (
                        // atome Icon
                        <Icon className={ICON_BRANDS_CLASSNAMES[item]}/>
                    ))
                }
            </div>
            <div class="footerNav">
                {
                    linkList.map((link)=>(
                        <Link className={}/>
                    ))
                }
                {/* <ul><li><a href="">Home</a></li>
                    <li><a href="">News</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Contact Us</a></li>
                    <li><a href="">our Team</a></li>
                </ul> */}
            </div>
            <div class="footerBottom">
                <p>Copyright &copy;{new Date().getFullYear()}; Designed by <span class="designer">Noman</span></p>
            </div>
        </div>
        </footer>
        
    )
}
export default Footer;