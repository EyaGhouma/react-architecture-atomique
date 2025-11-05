function Icon(props){
    const{
     className   
    }={...props}
    return(
        <a href=""><i className={className}></i></a>
    )
}
export default Icon;