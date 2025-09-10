
import React from 'react'
export function Button({ variant='default', size='md', className='', children, ...props }) {
  const sizes = { sm:'text-sm px-3 py-1.5', md:'text-sm px-4 py-2', lg:'text-base px-5 py-2.5' }
  return <button data-variant={variant} className={['button','inline-flex','items-center','gap-2',sizes[size]||sizes.md,'rounded-full',className].join(' ')} {...props}>{children}</button>
}
