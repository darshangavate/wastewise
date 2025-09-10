
import React from 'react'
export function Tabs({ children }){ return <div>{children}</div> }
export function TabsList({ children }){ return <div role='tablist'>{children}</div> }
export function TabsTrigger({ children }){ return <button role='tab'>{children}</button> }
export function TabsContent({ children }){ return <div>{children}</div> }
