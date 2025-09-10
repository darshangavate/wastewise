
import React from 'react'
export function Card({ className='', children, ...props }) { return <div className={['card',className].join(' ')} {...props}>{children}</div> }
export function CardHeader({ className='', children, ...props }) { return <div className={['p-4','border',className].join(' ')} {...props}>{children}</div> }
export function CardTitle({ className='', children, ...props }) { return <div className={['font-semibold',className].join(' ')} {...props}>{children}</div> }
export function CardContent({ className='', children, ...props }) { return <div className={['p-4',className].join(' ')} {...props}>{children}</div> }
