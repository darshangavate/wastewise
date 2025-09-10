
import React from 'react'
export function Checkbox({ id, defaultChecked, ...props }){ return <input id={id} type="checkbox" defaultChecked={defaultChecked} {...props} /> }
