(function getApi(){
    var httpx = new XMLHttpRequest();
    httpx.onreadystatechange = function(){
        if(this.readyState == 4 && this.status == 200){
            var element = this.responseText;
            var data = JSON.parse(element);
            var myText = "";
             for(var i = 0; i < data.length; i++){
            var cartoona = ` <div class="col-md-4 mb-4 text-center">
            <img src="${data[i].url}" alt="" style="width: 100%; height: 200px; object-fit: cover;">
            <h2>${data[i].title}</h2>
            <h5>${data[i].id}</h5>
            </div>
            `;
            myText += cartoona;
            }
         document.querySelector(".test").innerHTML = myText;
        }
    }
    httpx.open("GET", "https://jsonplaceholder.typicode.com/photos", true)
    httpx.send();
})()















