const Store=(()=>{
 const keys={employees:'peopleflow_employees',departments:'peopleflow_departments',attendance:'peopleflow_attendance',payroll:'peopleflow_payroll',performance:'peopleflow_performance',activities:'peopleflow_activities',settings:'peopleflow_settings'};
 const read=(k,def=[])=>{try{const v=localStorage.getItem(keys[k]);return v===null?def:JSON.parse(v)}catch{return def}};
 const write=(k,v)=>localStorage.setItem(keys[k],JSON.stringify(v));
 const today=new Date().toISOString().slice(0,10);
 const seed=()=>{
  if(localStorage.getItem(keys.departments)===null)write('departments',[
   ['Human Resources','People and culture operations.'],['Information Technology','Technology, infrastructure and security.'],['Finance','Financial planning and accounting.'],['Marketing','Brand, content and growth.'],['Sales','Customer relationships and revenue.'],['Operations','Business operations and delivery.'],['Customer Support','Customer success and service.'],['Design','Product and brand design.']
  ].map((x,i)=>({id:'DEP-'+String(i+1).padStart(3,'0'),name:x[0],description:x[1],manager:['Olivia Bennett','Noah Williams','Sophia Carter'][i%3],createdAt:'2025-01-0'+(i+1)})));
  if(localStorage.getItem(keys.employees)===null)write('employees',[
   ['Olivia Bennett','Human Resources','HR Manager','olivia@peopleflow.demo','+1 202 555 0101','2022-03-14',8200,'Active','Full-time','Female','1990-04-12','New York, USA'],
   ['Noah Williams','Information Technology','Senior Developer','noah@peopleflow.demo','+1 202 555 0102','2021-08-02',9800,'Active','Full-time','Male','1988-09-22','Brooklyn, USA'],
   ['Sophia Carter','Marketing','Marketing Lead','sophia@peopleflow.demo','+1 202 555 0103','2023-01-09',7600,'Active','Full-time','Female','1993-06-08','New York, USA'],
   ['Liam Anderson','Finance','Financial Analyst','liam@peopleflow.demo','+1 202 555 0104','2024-02-19',6400,'On Leave','Full-time','Male','1995-11-18','Queens, USA'],
   ['Ava Thompson','Design','Product Designer','ava@peopleflow.demo','+1 202 555 0105','2022-11-07',7100,'Active','Full-time','Female','1992-02-26','New York, USA'],
   ['Ethan Martinez','Sales','Account Executive','ethan@peopleflow.demo','+1 202 555 0106','2024-06-03',5900,'Active','Contract','Male','1996-07-14','Jersey City, USA'],
   ['Isabella Clark','Customer Support','Support Specialist','isabella@peopleflow.demo','+1 202 555 0107','2025-04-21',4800,'Active','Full-time','Female','1998-12-01','New York, USA'],
   ['Mason Lee','Operations','Operations Coordinator','mason@peopleflow.demo','+1 202 555 0108','2020-09-15',6900,'Inactive','Full-time','Male','1987-05-04','Bronx, USA']
  ].map((x,i)=>({id:'EMP-'+String(1001+i),name:x[0],department:x[1],position:x[2],email:x[3],phone:x[4],joiningDate:x[5],salary:x[6],status:x[7],type:x[8],gender:x[9],dob:x[10],address:x[11],emergencyName:'Emergency Contact',emergencyRelation:'Family',emergencyPhone:'+1 202 555 0199',bonus:0,deductions:0})));
  for(const k of ['attendance','payroll','performance','activities','settings'])if(localStorage.getItem(keys[k])===null)write(k,k==='settings'?{theme:'light',adminName:'Alex Morgan',adminEmail:'alex@peopleflow.demo',currency:'USD',dateFormat:'MM/DD/YYYY'}:[]);
  if(!read('attendance').length){const rows=read('employees').map((e,i)=>({id:'ATT-'+e.id,employeeId:e.id,date:today,status:['Present','Present','Late','On Leave','Present','Present','Absent','Present'][i%8]}));write('attendance',rows)}
  if(!read('payroll').length)write('payroll',read('employees').map(e=>({employeeId:e.id,bonus:e.bonus||0,deductions:e.deductions||0,paymentStatus:'Pending'})));
  if(!read('performance').length)write('performance',read('employees').slice(0,5).map((e,i)=>({id:'REV-'+(i+1),employeeId:e.id,score:[92,88,84,78,95][i],rating:['Excellent','Very Good','Very Good','Good','Excellent'][i],goal:'Deliver quarterly objectives',progress:[90,80,75,68,95][i],reviewDate:'2026-12-15'})));
 };
 seed();
 return {get:read,set:write,employees:()=>read('employees'),departments:()=>read('departments'),saveEmployees:v=>write('employees',v),activity:(title,detail='')=>{let a=read('activities');a.unshift({title,detail,time:new Date().toISOString()});write('activities',a.slice(0,30))},keys};
})();