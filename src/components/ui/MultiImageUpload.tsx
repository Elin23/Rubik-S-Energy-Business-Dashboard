import React,{useRef,useState} from 'react';
import {ImagePlus,Trash2} from 'lucide-react';
/** Preview only: compressed data URLs stored locally, not uploaded to a server. */
async function compress(file:File):Promise<string>{
 if(!file.type.startsWith('image/'))throw Error('الملف ليس صورة');
 if(file.size>12*1024*1024)throw Error('الحد الأقصى لحجم الصورة قبل الضغط 12 MB');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  const longest=Math.max(img.width,img.height);const ratio=Math.min(1,1100/longest);
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('تعذّرت معالجة الصورة');
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  return canvas.toDataURL('image/jpeg',.72);
 }finally{URL.revokeObjectURL(url)}
}
export default function MultiImageUpload({images,onChange}:{images:string[];onChange:(images:string[])=>void}){
 const ref=useRef<HTMLInputElement>(null),[error,setError]=useState(''),[working,setWorking]=useState(false);
 const add=async(files:FileList|null)=>{if(!files?.length)return;setError('');setWorking(true);try{
  const remaining=Math.max(0,6-images.length);if(files.length>remaining)throw Error('يمكن إرفاق حتى 6 صور لكل منشور');
  const uploaded=await Promise.all(Array.from(files).map(compress));onChange([...images,...uploaded]);
 }catch(e){setError(e instanceof Error?e.message:'تعذّرت إضافة الصور')}finally{setWorking(false);if(ref.current)ref.current.value=''}};
 return <div className="image-upload-block"><span className="image-upload-label">صور المنشور <small>حتى 6 صور • يوصى بصور مضغوطة</small></span><input ref={ref} type="file" accept="image/*" multiple hidden onChange={e=>void add(e.target.files)}/><button type="button" className="button outline image-add-button" disabled={working||images.length>=6} onClick={()=>ref.current?.click()}><ImagePlus size={17}/>{working?'جارٍ تجهيز الصور…':'رفع صور'}</button>{images.length>0&&<div className="uploaded-gallery">{images.map((src,i)=><div className="uploaded-photo" key={i}><img src={src} alt={`صورة ${i+1} للمنشور`}/><button type="button" aria-label={`حذف الصورة ${i+1}`} onClick={()=>onChange(images.filter((_,index)=>index!==i))}><Trash2 size={16}/></button></div>)}</div>}{error&&<p role="alert" className="image-error">{error}</p>}<p className="field-help">الصور محفوظة في متصفح هذه اللوحة فقط لأغراض المعاينة؛ لن تظهر في تطبيق العملاء قبل ربط Backend.</p></div>;
}
