export interface TableConfig<T> {
    rows: T[]
    columns: TableColum<T>[]
}

export interface TableColum<T>{
    key: keyof T
    header: string
    type: 'text'|'money'
}

export interface TableHeadProps<T> {
  columns: TableColum<T>[];
}

export interface TableProps<T> {
  config: TableConfig<T>;
}

export interface TableBodyProps<T>{
  config: TableConfig<T>
}

export interface TableCellContentProps {
    value: string,
    type: string
}