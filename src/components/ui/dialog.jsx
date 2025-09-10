
import React from 'react'
export function Dialog({ children }){ return <>{children}</> }
export function DialogTrigger({ children }){ return <>{children}</> }
export function DialogContent({ children }){ return <div className='p-4 border rounded-xl bg-white'>{children}</div> }
export function DialogHeader({ children }){ return <div className='mb-2'>{children}</div> }
export function DialogTitle({ children }){ return <div className='font-semibold'>{children}</div> }
export function DialogDescription({ children }){ return <div className='text-sm text-muted-foreground'>{children}</div> }
