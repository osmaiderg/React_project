import React from 'react'
import { TableCellContentProps } from '../interface/config-table.interface'



export const TableCellContent = ({value, type}: TableCellContentProps) => {
  switch (type) {
    case 'money':
        return `$${parseFloat(value).toFixed(2)}`
    case 'text':
        return <span>{value}</span>
    default:
        return <span>{value}</span>
  }
}