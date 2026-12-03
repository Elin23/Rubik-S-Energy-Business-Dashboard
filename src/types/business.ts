import type React from 'react';
export type Icon=React.ComponentType<{size?:number;strokeWidth?:number}>;
export type Page='overview'|'customers'|'maintenance'|'cleaning'|'products'|'content'|'devices'|'staff'|'contacts'|'audit'|'support'|'settings';
export type ModalState={kind:'product'|'customer'|'accept'|'staff'|'ticket'|'logout'|'reset'|'content'|'system'|'visit'|'device'|'cleaning'|'settings'|'delete'|'delete-staff'|'details';id?:string;collection?:string}|null;
export type Row=Record<string,any>;
