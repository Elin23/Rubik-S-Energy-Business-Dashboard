import React from'react';import{BusinessProvider,useBusiness}from'./context/BusinessContext';import LoginPage from'./pages/LoginPage';import BusinessShell from'./components/layout/BusinessShell';
function Router(){const{me,loading}=useBusiness();return loading?<div className="loading-screen">جارٍ تجهيز واجهة الشركة…</div>:me?<BusinessShell/>:<LoginPage/>}
export default function App(){return <BusinessProvider><Router/></BusinessProvider>}
