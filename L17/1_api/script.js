let btn=document.querySelector('button');
let URL='https://meowfacts.herokuapp.com/';

// function loadData;

async function getdata(MEOW_URL){
    try{
        let{data:{data}} = await axios.get(MEOW_URL);

        loadData(data);
    }
    catch(error){
        alert(error.message);
    };
}
btn.onclick=()=>{
    getdata(MEOW_URL);
}