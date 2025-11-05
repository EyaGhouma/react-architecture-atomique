import React from 'react'
import { BUTTON_DEFAULTS } from '../../defaults/button_default';

function Button(props) {
    const {
        className,
        type,
        children,
        toggled
    }={...BUTTON_DEFAULTS, ...props}
  return (
 
    <div>
         {toggled?
             <button className={className} type={type} data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                {children}
                </button>
                :
                <button className={className} type={type} >
                {children}
                </button>
    }
    </div>
  )
}

export default Button;

