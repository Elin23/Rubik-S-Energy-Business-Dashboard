import{LayoutDashboard,Users,CalendarDays,Droplets,Package,Newspaper,ShieldAlert,UserRoundCog,PhoneCall,ClipboardList,LifeBuoy,Settings}from'lucide-react';
import type{Page,Icon}from'../types/business';
export const groups:{title:string;items:{id:Page;label:string;icon:Icon;ownerOnly?:boolean}[]}[]=[
 {title:'نظرة عامة',items:[{id:'overview',label:'لوحة المعلومات',icon:LayoutDashboard}]},
 {title:'العملاء والخدمات',items:[{id:'customers',label:'العملاء والارتباطات',icon:Users},{id:'maintenance',label:'مواعيد الصيانة',icon:CalendarDays},{id:'cleaning',label:'سجل التنظيف',icon:Droplets}]},
 {title:'المنتجات والمحتوى',items:[{id:'products',label:'المنتجات والأسعار',icon:Package},{id:'content',label:'العروض والأخبار والأعمال',icon:Newspaper},{id:'devices',label:'الأعطال والإرشادات',icon:ShieldAlert}]},
 {title:'الإدارة',items:[{id:'staff',label:'الموظفون والصلاحيات',icon:UserRoundCog,ownerOnly:true},{id:'contacts',label:'محاولات التواصل',icon:PhoneCall,ownerOnly:true},{id:'audit',label:'سجل التعديلات',icon:ClipboardList},{id:'support',label:'الدعم التقني',icon:LifeBuoy},{id:'settings',label:'إعدادات الشركة',icon:Settings,ownerOnly:true}]}
];
export const titles:Record<Page,{title:string;subtitle:string}>={
 overview:{title:'لوحة المعلومات',subtitle:'ملخص نشاط الشركة ومواعيدها والمهام التي تحتاج متابعة.'},
 customers:{title:'العملاء والمنظومات',subtitle:'ملفات العملاء وطلبات الانضمام والمنظومات التابعة لكل عميل.'},
 maintenance:{title:'مواعيد الصيانة',subtitle:'تنظيم الزيارات ومتابعة حالة التنفيذ.'},
 cleaning:{title:'سجل التنظيف',subtitle:'متابعة تنظيف الألواح وفلاتر الإنفرتر.'},
 products:{title:'المنتجات والأسعار',subtitle:'إدارة كتالوج منتجات الشركة وخدماتها.'},
 content:{title:'العروض والأخبار والأعمال',subtitle:'إدارة محتوى الشركة الذي يظهر لزوار التطبيق.'},
 devices:{title:'الأعطال والإرشادات',subtitle:'تعليمات الأجهزة ورموز الأعطال الخاصة بالشركة.'},
 staff:{title:'الموظفون والصلاحيات',subtitle:'حسابات المالك والأدمن داخل الشركة فقط.'},
 contacts:{title:'محاولات التواصل',subtitle:'سجل فتح الاتصال أو واتساب، وليس إثباتًا لحدوث محادثة.'},
 audit:{title:'سجل التعديلات',subtitle:'التغييرات المقروءة والقيم السابقة والجديدة.'},
 support:{title:'الدعم التقني',subtitle:'التذاكر المرسلة إلى إدارة منصة Rubik’S Energy.'},
 settings:{title:'إعدادات الشركة',subtitle:'بيانات التواصل والهوية العامة للشركة.'}
};
export const fmt=(v:any)=>v===null||v===undefined?'—':String(v);
export const date=(v?:string)=>v?new Date(v).toLocaleDateString('ar-SY',{day:'numeric',month:'short',year:'numeric'}):'—';
export const labelOf:Record<string,string>={name:'الاسم',price:'السعر',status:'الحالة',phone:'رقم الموبايل',category:'التصنيف',title:'العنوان',body:'المحتوى',note:'ملاحظات',scheduled_at:'موعد الزيارة',technician:'الفني',model:'الموديل',code:'رمز العطل',guidance:'الإرشاد',description:'النبذة',address:'العنوان',currency:'العملة',power:'القدرة',inverter:'الإنفرتر',battery:'البطارية',panel:'الألواح',full_name:'الاسم الكامل',role:'الصلاحية',companyId:'الشركة',date:'التاريخ'};
