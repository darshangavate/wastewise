
import React from 'react'
export function DropdownMenu({ children }){ return <div className='relative inline-block'>{children}</div> }
export function DropdownMenuTrigger({ asChild, children }){ return asChild? children : <button>{children}</button> }
export function DropdownMenuContent({ children }){ return <div className='absolute right-0 mt-2 border rounded-xl bg-white shadow p-2'>{children}</div> }
export function DropdownMenuLabel({ children }){ return <div className='text-xs uppercase tracking-wide text-muted-foreground p-1'>{children}</div> }
export function DropdownMenuItem({ children, ...props }){ return <div className='px-3 py-2 rounded hover:bg-muted cursor-pointer' {...props}>{children}</div> }
export function DropdownMenuSeparator(){ return <hr className='my-2' /> }
