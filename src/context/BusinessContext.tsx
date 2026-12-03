import React,{createContext,useContext}from'react';
import{useBusinessController}from'../hooks/useBusinessController';
import type{BusinessController}from'../hooks/useBusinessController';
const Context=createContext<BusinessController|null>(null);
export function BusinessProvider({children}:{children:React.ReactNode}){const data=useBusinessController();return <Context.Provider value={data}>{children}</Context.Provider>}
export function useBusiness(){const c=useContext(Context);if(!c)throw Error('BusinessProvider missing');return c}
