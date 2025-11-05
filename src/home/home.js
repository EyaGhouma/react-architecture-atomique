import React from "react";
import Headers from "../header/header";
import Footer from "../footer/footer";
function Home (){
    return(
        <div>
            <Headers/>
            {/* /<div style={{height: '300px'}}></div> */}
            <Footer
            socialList = {["facebook","instagram","twitter","google_plus","youtube"]}
            linkList={["home","news","about","contact","team"]}
            />
        </div>
    );
}
export default Home;