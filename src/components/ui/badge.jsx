
import React from 'react'
export function Badge({ className='', children, ...props }) { return <span className={['badge',className].join(' ')} {...props}>{children}</span> }
