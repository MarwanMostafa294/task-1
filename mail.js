
// بيانات الموظف الاول
const employee1 = {
    name : "Mohamed" ,
    age : 25 ,
    jopTittle : "Engeneering" ,
    isManager  : false ,
    skills  : ["markting" , "football" , "photografer"] ,
    salary :[ 19000, 11600 , 85000] ,
    contery : "Island" ,
    City : "Sedny"
}
var total1 =[employee1.salary[0]+employee1.salary[1]+employee1.salary[2]]
var avrege1= [total1/employee1.salary.length]


// بيانات الموظف الثاني
const employee2 = {
    name : "Marwan" ,
    age : 19 ,
    jopTittle : "Programmer" ,
    isManager  : true ,
    skills  : ["markting" , "football" , "photografer"] ,
    salary :[ 155000 , 160000 , 35000] ,
    contery : "Egypt" ,
    City : "El Mahalla El Kubra"
}
var total2 =[employee2.salary[0]+employee2.salary[1]+employee2.salary[2]]
var avrege2= [total2/employee2.salary.length]

// بيانات الموظف الثالث
const employee3 = {
    name : "Moatasem" ,
    age : 30 ,
    jopTittle : "Teacher" ,
    isManager  : true ,
    skills  : ["markting" , "football" , "photografer"] ,
    salary :[ 15500 , 12000 , 55000] ,
    contery : "Germany" ,
    City : "Munich"
}
var total3 =[employee3.salary[0]+employee3.salary[1]+employee3.salary[2]]
var avrege3= [total3/employee3.salary.length]

// لحساب قيمه المتوسط
var allEmployees =[employee1 , employee2 , employee3 ]
var total =[employee1.salary[0] + employee1.salary[1] + employee1.salary[2]]
var avrege = [total/employee1.salary.length]

console.log(avrege)

// اسم الموظف

console.log(employee1.name)
console.log(employee2.name)
console.log(employee3.name)

// وظيفته.

console.log(employee1.jopTittle)
console.log(employee2.jopTittle)
console.log(employee3.jopTittle)

// هل هو Manager ولا لأ.

console.log(employee1.isManager)
console.log(employee2.isManager)
console.log(employee3.isManager)

// عدد المهارات اللي عنده.

console.log(employee1.skills.length)
console.log(employee2.skills.length)
console.log(employee3.skills.length)

// متوسط راتبه.

console.log(avrege1)
console.log(avrege2)
console.log(avrege3)

// مجموع مرتب الموظف الاول  علي مدار شهرين

console.log(employee1.salary[0]+employee1.salary[1])

//  احسب مجموع الرواتب لكل الموظفين مع بعض (يعني total company salary).

console.log([total1+total2+total3])

// نوع بيانات كل خاصية باستخدام typeof

console.log(typeof employee1.isManager)
console.log(typeof employee1.City)
console.log(typeof employee1.name)
console.log(typeof employee1.age)
console.log(typeof employee1.salary)
console.log(typeof employee1.skills)
console.log(typeof employee1.contery)
console.log(typeof employee1.jopTittle)