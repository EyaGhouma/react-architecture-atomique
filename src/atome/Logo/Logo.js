import { Default_Logo } from "../../defaults/default_logo";
import './Logo.css'
function Logo(props){
    const{
        src,
        alt,
        className,
        
    }={...Default_Logo,...props};
    return(
        <div>
            <img 
            src={src} 
            alt={alt} 
            className={className}
            />
        </div>
    )
}
export default Logo;