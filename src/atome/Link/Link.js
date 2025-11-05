import { LinkDefault } from "../../defaults/link_default";

function Link(props){
    const{
        className
    }={...LinkDefault, ...props}
    return(
         <a href=""><i className={className}></i></a>
    )
}
export default Link;