import React,{useRef,useState}from'react';
import{Building2,ImagePlus,Trash2}from'lucide-react';
import{useBusiness}from'../context/BusinessContext';

/** رفع شعار الشركة يخص هوية الشركة؛ يظل شعار Rubik’S Energy في الشريط الجانبي. */
export default function SettingsPage(){
 const{page,extra,isOwner,open,reset,setExtra}=useBusiness();
 const fileRef=useRef<HTMLInputElement>(null);
 const[error,setError]=useState('');
 if(page!=='settings')return null;
 const saveLogo=(file:File|undefined)=>{
  if(!file)return;
  if(!file.type.startsWith('image/')){setError('اختر ملف صورة صالحًا.');return}
  if(file.size>5*1024*1024){setError('الحد الأقصى لحجم الصورة هو 5 ميغابايت.');return}
  const reader=new FileReader();
  reader.onerror=()=>setError('تعذر قراءة الصورة.');
  reader.onload=()=>{
   const image=new Image();
   image.onerror=()=>setError('تعذر عرض الصورة المحددة.');
   image.onload=()=>{
    const scale=Math.min(1,512/Math.max(image.width,image.height));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
    const ctx=canvas.getContext('2d');if(!ctx){setError('تعذر تجهيز الصورة.');return}
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    const data=canvas.toDataURL('image/webp',0.82);
    setExtra(old=>({...old,company:{...old.company,logo:data}}));setError('');
   };
   image.src=String(reader.result);
  };
  reader.readAsDataURL(file);
 };
 return <>
  <section className="surface settings-clean">
   <div className="section-head"><div><h2>معلومات الشركة</h2><p>البيانات التي تظهر للعملاء في دليل الشركات</p></div>{isOwner?<button className="button primary" onClick={()=>open('settings',extra.company)}>تعديل المعلومات</button>:null}</div>
   <div className="about-inline">
    {extra.company.logo?<img src={extra.company.logo} alt={`شعار ${extra.company.name}`} style={{objectFit:'contain',background:'#fff'}}/>:<div style={{width:56,height:56,borderRadius:13,background:'#edf4f8',color:'#315773',display:'flex',justifyContent:'center',alignItems:'center'}}><Building2 size={26}/></div>}
    <div><b>{extra.company.name}</b><p>{extra.company.city} · {extra.company.phone}</p></div>
   </div>
   <div style={{padding:'2px 24px 24px'}}>
    <h3 style={{fontSize:15,color:'#213e55',marginBottom:8}}>شعار الشركة</h3>
    <p style={{fontSize:12,color:'#708393',lineHeight:1.9,marginBottom:13}}>يظهر شعار الشركة في ملفها وفي التطبيق بجانب اسمها ومنظومات عملائها. يمكن رفع شعار بخلفية شفافة أو بيضاء؛ سيتم تصغيره للحفظ في بيانات المعاينة.</p>
    {isOwner?<div style={{display:'flex',flexWrap:'wrap',gap:9}}>
      <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" style={{display:'none'}} onChange={event=>{saveLogo(event.target.files?.[0]);event.target.value=''}}/>
      <button className="button primary" type="button" onClick={()=>fileRef.current?.click()}><ImagePlus size={17}/> {extra.company.logo?'تغيير الشعار':'رفع شعار الشركة'}</button>
      {extra.company.logo?<button className="button danger-outline" type="button" onClick={()=>{if(window.confirm('هل تريد حذف شعار الشركة؟'))setExtra(old=>({...old,company:{...old.company,logo:''}}))}}><Trash2 size={16}/> حذف الشعار</button>:null}
    </div>:<p style={{fontSize:12,color:'#708393'}}>مالك الشركة هو المخوّل بتغيير الشعار.</p>}
    {error?<p role="alert" style={{color:'#a73b44',fontSize:12,marginTop:8}}>{error}</p>:null}
   </div>
   <div className="detail-grid">{[['اسم الشركة',extra.company.name],['المحافظة',extra.company.city],['الهاتف',extra.company.phone],['واتساب',extra.company.whatsapp],['العملة',extra.company.currency],['المالك',extra.company.owner]].map(([k,v])=><div key={k} className="detail-item"><span>{k}</span><strong>{v}</strong></div>)}</div>
   <div className="detail-description"><span>نبذة الشركة</span><p>{extra.company.description}</p></div>
  </section>
  <div className="settings-bottom"><p>بيانات محلية للمعاينة؛ لا يوجد ربط فعلي بلوحة مالك المنصة أو التطبيق.</p>{isOwner&&<button className="button danger-outline" onClick={()=>open('reset')}>إعادة ضبط بيانات المعاينة</button>}</div>
 </>;
}
