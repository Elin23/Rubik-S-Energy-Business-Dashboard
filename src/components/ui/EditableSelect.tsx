import React,{useState} from 'react';
import {Plus,Check,X} from 'lucide-react';
import {useBusiness} from '../../context/BusinessContext';

/** A reusable, persisted catalog selector for this local UI preview. */
export default function EditableSelect({label,value,onChange,options,catalogKey,required=false,allowCreate=true}:{label:string;value:string;onChange:(value:string)=>void;options:(string|{label:string;value:string})[];catalogKey:string;required?:boolean;allowCreate?:boolean}){
 const {extra,addCatalogItem}=useBusiness();
 const [adding,setAdding]=useState(false),[entry,setEntry]=useState('');
 const normalized=options.map(x=>typeof x==='string'?{label:x,value:x}:x);
 const extras=(extra.catalogs[catalogKey]||[]).map(x=>({value:x,label:x}));
 const all=[...normalized,...extras].filter((x,i,a)=>a.findIndex(z=>z.value===x.value)===i);
 if(value&&!all.some(o=>o.value===value))all.push({value,label:value});
 const commit=()=>{const v=entry.trim();if(!v)return;addCatalogItem(catalogKey,v);onChange(v);setEntry('');setAdding(false)};
 return <div className="catalog-field"><label className="form-field"><span>{label}{required&&<b aria-hidden="true"> *</b>}</span><select value={value} required={required} onChange={e=>onChange(e.target.value)}><option value="" disabled>اختر من القائمة</option>{all.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
 {allowCreate&&(adding?<div className="catalog-add-row"><input autoFocus aria-label={`إضافة خيار إلى ${label}`} value={entry} onChange={e=>setEntry(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();commit()}}} placeholder="اسم الخيار الجديد"/><button type="button" className="icon-button" aria-label="حفظ الخيار الجديد" onClick={commit}><Check size={18}/></button><button type="button" className="icon-button" aria-label="إلغاء إضافة الخيار" onClick={()=>{setAdding(false);setEntry('')}}><X size={18}/></button></div>:<button type="button" className="catalog-add-trigger" onClick={()=>setAdding(true)}><Plus size={14}/> إضافة خيار جديد</button>)}
 </div>;
}
