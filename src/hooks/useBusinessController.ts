import React,{useCallback,useEffect,useMemo,useState}from'react';
import{request,selectDemoUser,resetDemo}from'../api';
import{demoExtra}from'../demo/businessExtra';
import type{Extra}from'../demo/businessExtra';
import type{Page,ModalState,Row}from'../types/business';
const EXTRA_KEY='rubiks-business-v11-extra-preview';
const newId=()=>`local-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
const initialExtra=():Extra=>{try{const x=JSON.parse(localStorage.getItem(EXTRA_KEY)||'null');return x&&x.visits?{...JSON.parse(JSON.stringify(demoExtra)),...x,catalogs:{...demoExtra.catalogs,...(x.catalogs||{})},content:(x.content||[]).map((c:Row)=>({...c,images:c.images||[]}))}:JSON.parse(JSON.stringify(demoExtra))}catch{return JSON.parse(JSON.stringify(demoExtra))}};
export function useBusinessController(){
 const[me,setMe]=useState<Row|null>(null),[loading,setLoading]=useState(true),[login,setLogin]=useState({phone:'',password:''}),[passwordVisible,setPasswordVisible]=useState(false);
 const[page,setPage]=useState<Page>('overview'),[drawer,setDrawer]=useState(false),[collapsed,setCollapsed]=useState(false),[modal,setModal]=useState<ModalState>(null),[form,setForm]=useState<Row>({}),[query,setQuery]=useState(''),[filter,setFilter]=useState('الكل'),[pageNum,setPageNum]=useState(1);
 const[customers,setCustomers]=useState<Row[]>([]),[products,setProducts]=useState<Row[]>([]),[audits,setAudits]=useState<Row[]>([]),[contacts,setContacts]=useState<Row[]>([]),[staff,setStaff]=useState<Row[]>([]),[tickets,setTickets]=useState<Row[]>([]);
 const[extra,setExtra]=useState<Extra>(initialExtra),[notice,setNotice]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const isOwner=me?.role==='company_owner';
 const flash=(message:string)=>{setNotice(message);setError('');};
 useEffect(()=>{try{localStorage.setItem(EXTRA_KEY,JSON.stringify(extra))}catch{setError('المساحة المحلية امتلأت. قلّل عدد الصور أو حجمها قبل إعادة المحاولة.')}},[extra]);
 const refresh=useCallback(async()=>{try{const r=await request('/auth/me');if(!['company_owner','company_admin'].includes(r.user?.role))throw Error('الحساب غير مخوّل');setMe(r.user)}catch{setMe(null)}finally{setLoading(false)}},[]);
 const load=useCallback(async()=>{try{const results=await Promise.all(['/business/customers','/business/products','/business/audit','/business/contact-attempts','/business/staff','/business/support'].map(p=>request(p)));setCustomers(results[0].customers||[]);setProducts(results[1].products||[]);setAudits(results[2].audits||[]);setContacts(results[3].attempts||[]);setStaff(results[4].staff||[]);setTickets(results[5].tickets||[])}catch(e:any){setError(e.message||'تعذر تحميل بيانات المعاينة')}},[]);
 useEffect(()=>{void refresh()},[refresh]);useEffect(()=>{if(me)void load()},[me,load]);
 useEffect(()=>{setQuery('');setFilter('الكل');setPageNum(1);setDrawer(false);setForm({});window.scrollTo(0,0)},[page]);
 useEffect(()=>{setPageNum(1)},[query,filter]);
 const attempt=async(fn:()=>Promise<void>)=>{setBusy(true);setError('');try{await fn()}catch(e:any){setError(e.message||'تعذر تنفيذ الطلب')}finally{setBusy(false)}};
 const signIn=async(e:React.FormEvent)=>{e.preventDefault();await attempt(async()=>{await request('/auth/login','POST',login);await refresh()})};
 const preview=async(role:'owner'|'admin')=>{await attempt(async()=>{await selectDemoUser(role==='owner'?'owner-a':'admin-a');await refresh()})};
 const logout=async()=>{await attempt(async()=>{await request('/auth/logout','POST');setMe(null);setModal(null);setPage('overview')})};
 const reset=async()=>{await attempt(async()=>{await resetDemo();localStorage.removeItem(EXTRA_KEY);setExtra(JSON.parse(JSON.stringify(demoExtra)));setMe(null);setPage('overview');setModal(null)})};
 const open=(kind:NonNullable<ModalState>['kind'],item?:Row,collection?:string)=>{setForm(item?{...item}:{});setModal({kind,id:item?.id,collection})};
 const change=(key:string,value:any)=>setForm(s=>({...s,[key]:value}));
 const addCatalogItem=(key:string,label:string)=>{const value=label.trim();if(!value)return;setExtra(old=>({...old,catalogs:{...old.catalogs,[key]:[...new Set([...(old.catalogs[key]||[]),value])]}}));};
 const editExtra=(collection:Exclude<keyof Extra,'company'|'auditLogs'>,item:Row)=>{setExtra(old=>{const before=(old[collection] as Row[]).find(r=>r.id===item.id);const fields=Object.fromEntries(Object.entries(item).filter(([k,v])=>k!=='id'&&(!before||before[k]!==v)));const previous=before?Object.fromEntries(Object.keys(fields).map(k=>[k,before[k]??'—'])):null;const entry={id:newId(),company_id:me?.companyId,actor:me?.name,entity_type:({systems:'منظومة',visits:'زيارة صيانة',cleaning:'عملية تنظيف',content:'محتوى',devices:'إرشاد عطل'} as Record<string,string>)[collection],action:before?'update':'create',before_value:previous,after_value:fields,created_at:new Date().toISOString()};return {...old,[collection]:before?(old[collection] as Row[]).map(r=>r.id===item.id?item:r):[{...item,id:newId()},...(old[collection] as Row[])],auditLogs:[entry,...old.auditLogs]}});setModal(null);flash('تم حفظ التعديلات التجريبية.')};
 const removeExtra=(collection:Exclude<keyof Extra,'company'|'auditLogs'>,id:string)=>{setExtra(old=>{const oldRow=(old[collection] as Row[]).find(r=>r.id===id);const summary=oldRow?{name:oldRow.name||oldRow.title||oldRow.model||oldRow.kind||oldRow.technician||id}:{id};const entry={id:newId(),company_id:me?.companyId,actor:me?.name,entity_type:collection,action:'delete',before_value:summary,after_value:{status:'محذوف'},created_at:new Date().toISOString()};return {...old,[collection]:(old[collection] as Row[]).filter(r=>r.id!==id),auditLogs:[entry,...old.auditLogs]}});setModal(null);flash('تم حذف السجل من المعاينة.')};
 const save=async(e:React.FormEvent)=>{e.preventDefault();if(!modal)return;await attempt(async()=>{
 if(modal.kind==='product'){const payload={name:form.name,category:form.category||'ألواح شمسية',price:Number(form.price),currency:form.currency||'USD'};if(Number(payload.price)<0||!payload.name)throw Error('يرجى التحقق من اسم المنتج والسعر');await request(modal.id?`/business/products/${modal.id}`:'/business/products',modal.id?'PATCH':'POST',payload);await load()}
 else if(modal.kind==='staff'){if(!isOwner)throw Error('صلاحية مالك الشركة فقط');if(!/^\+?[0-9]{8,15}$/.test(String(form.phone||'').replace(/[\s()-]/g,'')))throw Error('يرجى إدخال رقم موبايل صحيح');await request('/business/staff','POST',{name:form.name,phone:form.phone});await load()}
 else if(modal.kind==='delete-staff'){if(!isOwner)throw Error('صلاحية مالك الشركة فقط');if(form.role==='company_owner'||form.id===me?.id)throw Error('لا يمكن حذف مالك الشركة أو حسابك الحالي');await request(`/business/staff/${modal.id}`,'DELETE');await load()}
 else if(modal.kind==='ticket'){await request('/support/tickets','POST',{subject:form.subject,body:form.body});await load()}
 else if(modal.kind==='customer'){if(!modal.id)throw Error('العميل غير موجود');await request(`/business/memberships/${modal.id}/accept`,'POST');await load()}
 else if(modal.kind==='settings'){if(!isOwner)throw Error('الإعدادات للمالك فقط');setExtra(old=>({...old,company:{...old.company,...form}}))}
 else if(modal.kind==='system'){if(!customers.some(c=>c.userId===form.customerId&&c.status==='active'))throw Error('يجب اختيار عميل مرتبط بالشركة');editExtra('systems',form);}else if(modal.kind==='visit')editExtra('visits',form);else if(modal.kind==='cleaning')editExtra('cleaning',form);else if(modal.kind==='content')editExtra('content',{...form,images:form.images||[]});else if(modal.kind==='device')editExtra('devices',form);
 setModal(null);flash('تم حفظ البيانات في المعاينة.');})};
 const values=useMemo(()=>({customers,systems:extra.systems,maintenance:extra.visits,cleaning:extra.cleaning,products,content:extra.content,devices:extra.devices,staff,contacts,audit:[...extra.auditLogs,...audits],support:tickets} as Record<string,Row[]>),[customers,extra,products,staff,contacts,audits,tickets]);
 const rows=values[page]||[];
 const filtered=rows.filter(r=>Object.values(r).some(v=>typeof v==='string'&&v.toLowerCase().includes(query.toLowerCase()))&&(filter==='الكل'||r.status===filter||r.category===filter||r.kind===filter));
 const visible=filtered.slice((pageNum-1)*7,pageNum*7);
 return{me,loading,login,setLogin,passwordVisible,setPasswordVisible,page,setPage,drawer,setDrawer,collapsed,setCollapsed,modal,setModal,form,setForm,query,setQuery,filter,setFilter,pageNum,setPageNum,customers,products,audits,contacts,staff,tickets,extra,setExtra,notice,setNotice,error,setError,busy,isOwner,refresh,load,signIn,preview,logout,reset,open,change,save,editExtra,removeExtra,addCatalogItem,filtered,visible,flash,attempt};
}
export type BusinessController=ReturnType<typeof useBusinessController>;
