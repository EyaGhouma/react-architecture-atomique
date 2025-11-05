import { Default_Input } from "../../defaults/default_input";

function Input(props){
    const{
        className,
        placeholder,
        type,
        onChange
        
    }={...Default_Input,...props}
    return(
       <input
       type={type}
       placeholder={placeholder}
       className={className}
       onChange={onChange}
       />
    )
}
export default Input;