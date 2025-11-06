


let title = document.getElementById("title");//1
let price = document.getElementById("price");//2
let taxes = document.getElementById("taxes");//3
let ads = document.getElementById("ads");//4
let discount = document.getElementById("discount");//5
let total = document.getElementById("total");//6
let count = document.getElementById("count");//7
let category = document.getElementById("category");//8
let sudmet = document.getElementById("sudmet");//9 
let mood = 'Create'
let temp;
// console.log(title,price,taxes,ads,discount,total,count,category,sudmet);
function getTotl() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040'
    }
    else {
        total.innerHTML = '';
        total.style.background = '#a00d02'
    }

};


let datapro;

if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product)
} else {
    datapro = [];
};
//  let datapro ;

//  if(localStorage.getItem('ourProducts')!= null)
//  {
//     datapro=JSON.parse(localStorage.getItem('ourProducts'));
//      dispayProducts()
//  }
//  else
//  {
//     datapro=[] ;
//  };

sudmet.onclick = function () {
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    };

    if (mood === 'create') {
        if (newPro.count > 1) {
            for (let i = 0; i < newPro.count; i++) {
                datapro.push(newPro);
            }
        } else {
            datapro.push(newPro);
        }
    }
    else {

        datapro[temp] = newPro;
        mood = 'create'
        sudmet.innerHTML = 'Create'
        count.style.display = 'block'
    }

    // datapro.push(newPro);
    localStorage.setItem('product', JSON.stringify(datapro))
    creatValew()
    shwData()
};
function creatValew() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}
//read
function shwData() {
    getTotl()
    let table = '';

    for (let i = 0; i < datapro.length; i++) {
        table += `
        <tr>
              <td> ${i}</td>  
              <td> ${datapro[i].title}</td>
              <td>  ${datapro[i].price}</td>
              <td>  ${datapro[i].taxes}</td>
              <td>  ${datapro[i].ads}</td>
              <td>  ${datapro[i].discount}</td>
              <td>  ${datapro[i].datapro} </td>
              <td>  ${datapro[i].total} </td>
              <td>  ${datapro[i].category}</td>
              <td > <button onclick='ubdatProduct(${i})'  id="ubdate">ubdate</button> </td>
              <td > <button onclick='dleteData(${i})'  id="delete">delete</button> </td>
            </tr>
            `;
    }
    document.getElementById('tbody').innerHTML = table;
    let btn = document.getElementById('deletall');
    if (datapro.length >= 0) {
        btn.innerHTML = `
     <button onclick='deleteAll()'  id="delete">deleteAll (${datapro.length})</button> 
    `
    }
    else {
        btn.innerHTML = ``;
    }
}
shwData()
function dleteData(i) {
    datapro.splice(i, 1);
    localStorage.product = JSON.stringify(datapro);
    shwData()
}
function deleteAll() {
    datapro.splice(0);
    localStorage.product = JSON.stringify(datapro);
    localStorage.clear;
    shwData()
}





function ubdatProduct(i) {

    title.value = datapro[i].title;

    price.value = datapro[i].price;

    taxes.value = datapro[i].taxes;

    ads.value = datapro[i].ads;

    discount.value = datapro[i].discount;

    // total.value=prodacts[i].total;

    count.style.display = 'none'
    category.value = datapro[i].category;
    sudmet.innerHTML = "updat"
    getTotl()

    mood = 'updat'

    temp = i;
    scroll(
        { top: 0 }
    )

   
}

//searsh
let searschModo = 'titel';
function getSearsh(id) {
    let search = document.getElementById('searsh');
    if (id == 'searshtitel') {
        searschModo = 'titel';
        search.Placeholder = 'Search By Titel';
    } else {
        searschModo = 'category'
        search.Placeholder = 'Search By category';
    }
    search.focus()
    // search.valur = '';
    // shwData()
}

function searshData(value) {
    let table = '';

    if (searschModo == 'titel') {
        for (let i = 0; i < datapro.length; i++) {
            if (datapro[i].title.includes(value.toLowerCase())) {
                table += `
        <tr>
              <td> ${i}</td>  
              <td> ${datapro[i].title}</td>
              <td>  ${datapro[i].price}</td>
              <td>  ${datapro[i].taxes}</td>
              <td>  ${datapro[i].ads}</td>
              <td>  ${datapro[i].discount}</td>
              <td>  ${datapro[i].datapro} </td>
              <td>  ${datapro[i].total} </td>
              <td>  ${datapro[i].category}</td>
              <td > <button onclick='ubdatProduct(${i})'  id="ubdate">ubdate</button> </td>
              <td > <button onclick='dleteData(${i})'  id="delete">delete</button> </td>
            </tr>
            `;
            }
        }
    }
    else {
        for (let i = 0; i < datapro.length; i++) {
            if (datapro[i].category.includes(value.toLowerCase()))

                table += `
            <tr>
                  <td> ${i}</td>  
                  <td> ${datapro[i].title}</td>
                  <td>  ${datapro[i].price}</td>
                  <td>  ${datapro[i].taxes}</td>
                  <td>  ${datapro[i].ads}</td>
                  <td>  ${datapro[i].discount}</td>
                  <td>  ${datapro[i].datapro} </td>
                  <td>  ${datapro[i].total} </td>
                  <td>  ${datapro[i].category}</td>
                  <td > <button onclick='ubdatProduct(${i})'  id="ubdate">ubdate</button> </td>
                  <td > <button onclick='dleteData(${i})'  id="delete">delete</button> </td>
                </tr>
                `;
        }
    }
    document.getElementById('tbody').innerHTML = table;
}










