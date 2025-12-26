import React from 'react'
import { Table } from './Table';
import { TableConfig } from '../interface/config-table.interface';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

const TableProducts = () => {
    const productTableConfig: TableConfig<Product> = {
        rows: [
            {
                id: '1',
                name: 'Laptop',
                description: 'High-performance laptop',
                price: 1200,
            },
            {
                id: '2',
                name: 'Smartphone',
                description: 'Latest model smartphone',
                price: 800,
            },

        ],
        columns: [
            {
                key: 'id',
                header: 'ID',
                type: 'text'
            },
            {
                key: 'name',
                header: 'Nombre',
                type: 'text'
            },
            {
                key: 'price',
                header: 'Precio',
                type: 'money'
            },
        ],
    };
    return (

        <div className="flex flex-col justify-center items-center h-screen bg-gray-900 gap-8">
            <h1 className="text-3xl font-bold text-white">
                Componente de tabla reusable
            </h1>
            <div className="max-w-xl flex flex-col gap-4">

                <Table config={productTableConfig} />
            </div>
        </div>
    );

}

export default TableProducts
