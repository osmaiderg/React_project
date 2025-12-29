import React from 'react';

import { TableHead } from './TableHead';
import { TableBody } from './TableBody';
import {TableProps } from '../interface/config-table.interface';



export const Table = <T,>({ config }: TableProps<T>) => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg text-white">
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <TableHead columns={config.columns}/>
          <TableBody config={config} />
        </table>
      </div>
    </div>
  );
};