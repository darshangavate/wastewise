
import React from 'react'
export function Select({ defaultValue, children }) { return <div data-select defaultValue={defaultValue}>{children}</div> }
export function SelectTrigger({ className='', children }){ return <div className={className}>{children}</div> }
export function SelectContent({ children }){ return <div>{children}</div> }
export function SelectItem({ value, children, ...props }){ return <div className='px-3 py-2 border rounded-xl cursor-pointer my-1' {...props}>{children}</div> }
export function SelectValue({ placeholder }){ return <span>{placeholder}</span> }
