import React,{useEffect,useState} from 'react';
import {ArrowRight,UserRound,Phone,Plus,Eye,Pencil,Trash2} from 'lucide-react';
import RecordList,{Status} from '../components/ui/RecordList';
import {useBusiness} from '../context/BusinessContext';
import {date} from '../config/business';
export default function CustomersPage(){
 const {page,customers,open,extra,setModal}=useBusiness();
 const [selectedId,setSelectedId]=useState<string|null>(null);
 useEffect(()=>{if(page!=='customers')setSelectedId(null)},[page]);
 if(page!=='customers')return null;
 const selected=customers.find(x=>x.id===selectedId);
 const systems=selected?extra.systems.filter(s=>s.customerId===selected.userId):[];
 return selected?<>
   <button className="back-link" onClick={()=>setSelectedId(null)}><ArrowRight size={17}/> العودة إلى العملاء</button>
   <section className="company-hero"><span className="company-hero-icon"><UserRound size={28}/></span><div><span className="section-kicker">ملف العميل والمنظومات</span><h2>{selected.full_name}</h2><span className="hero-location"><Phone size={15}/><span dir="ltr">{selected.phone}</span></span></div><div className="hero-actions"><Status value={selected.status}/></div></section>
   <section className="surface detail-surface"><div className="section-head"><h2>بيانات العميل</h2></div><div className="detail-grid">{[['الاسم',selected.full_name],['رقم الموبايل',selected.phone],['الحالة',selected.status==='active'?'مرتبط':'بانتظار الموافقة'],['تاريخ الانضمام',date(selected.joined_at)]].map(([l,v])=><div className="detail-item" key={l}><span>{l}</span><strong>{v}</strong></div>)}</div></section>
   <section className="surface detail-surface customer-systems"><div className="section-head"><div><h2>منظومات العميل</h2><p>المنظومات والأجهزة مرتبطة بهذا العميل مباشرة</p></div>{selected.status==='active'&&<button className="button primary" onClick={()=>open('system',{customerId:selected.userId})}><Plus size={17}/> إضافة منظومة</button>}</div>
   {systems.length?<div className="system-rows">{systems.map(s=><div className="system-row" key={s.id}><div className="system-row-main"><b>{s.name}</b><small>{s.power||'—'} · {s.panel||'لا توجد ألواح محددة'} · {s.inverter||'لا يوجد إنفرتر محدد'}</small></div><div className="system-actions"><button className="icon-button" aria-label="تفاصيل المنظومة" title="تفاصيل المنظومة" onClick={()=>open('details',s,'systems')}><Eye size={18}/></button><button className="icon-button" aria-label="تعديل المنظومة" title="تعديل المنظومة" onClick={()=>open('system',s)}><Pencil size={17}/></button><button className="icon-button" aria-label="حذف المنظومة" title="حذف المنظومة" onClick={()=>setModal({kind:'delete',id:s.id,collection:'systems'})}><Trash2 size={17}/></button></div></div>)}</div>:<p className="soft-message">لا توجد منظومات لهذا العميل حتى الآن.</p>}
   </section>
  </>:<><RecordList records={customers} cols={[{label:'العميل',value:r=><><b>{r.full_name}</b><small className="table-secondary" dir="ltr">{r.phone}</small></>},{label:'الحالة',value:r=><Status value={r.status}/>},{label:'المنظومات',value:r=>extra.systems.filter(s=>s.customerId===r.userId).length},{label:'تاريخ طلب الانضمام',value:r=>date(r.requested_at)},{label:'تاريخ الارتباط',value:r=>date(r.joined_at)}]} filters={[{value:'pending',label:'بانتظار الموافقة'},{value:'active',label:'مرتبط'}]} onView={r=>setSelectedId(r.id)} onEdit={r=>r.status==='pending'?open('customer',r):setSelectedId(r.id)} viewTitle="الملف والمنظومات"/>{customers.some(c=>c.status==='pending')&&<p className="small-help">للموافقة على طلب انضمام، افتح إجراء التعديل في صف العميل المطلوب. الربط هنا تجريبي.</p>}</>;
}
