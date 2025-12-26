import React from 'react'
import { TableConfig } from '../interface/config-table.interface';
import { Table } from './Table';

export interface User {
  id: string;
  name: string;
  email: string;
}



const TableUser = () => {
  const   userTableConfig: TableConfig<User> = {
    rows: [
    //{ id: '1', name: 'John Doe', email: 'john@example.com' },
    //{ id: '2', name: 'Jane Smith', email: 'jane@example.com' },
      {id: '3', name: 'Osmaider Gutierrez', email: 'osmaider@gmail.com'}
      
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
        key: 'email',
        header: 'Correo Electrónico',
         type: 'text'
      },
    ],
    
  };
  
    return(
      <div className="flex flex-col justify-center items-center h-screen bg-gray-500 gap-8">
      <h1 className="text-3xl font-bold text-white">
        Component table
      </h1>
      <div className="max-w-xl flex flex-col gap-4">
        <Table config={userTableConfig}/>
       
      </div>
    </div>
    )
}

export default TableUser
