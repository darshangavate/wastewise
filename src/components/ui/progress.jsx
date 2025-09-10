
import React from 'react'
export function Progress({ value=0, className='' }) {
  return (
    <div className={['w-full','h-2','bg-[var(--progress-background,_#eee)]','rounded',className].join(' ')}>
      <div className='h-full rounded' style={{ width: `${value}%`, background: 'hsl(var(--primary))' }} />
    </div>
  )
}
