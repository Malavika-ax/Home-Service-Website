// home page (web.html)

const homepage=document.querySelector(".hero");
if(homepage){
    const srchinp=document.querySelector(".searchbar input");
    const srchbtn=document.querySelector(".searchbar button");
    if(srchinp && srchbtn){
         function search(){
        const srchvalue=srchinp.value.toLowerCase().trim();
        if(srchvalue===""){
            alert("Please enter a service name");
            return;
        }  
        if(srchvalue.includes("plumb")||
           srchvalue.includes("electric")||
           srchvalue.includes("clean")||
           srchvalue.includes("repair")||
           srchvalue.includes("ac")
        ){
          window.location.href="service.html";
        }
        else{
            alert("Service not found. Try our existing services");
        }
       }
        srchbtn.addEventListener("click", search);
    }
}


// service page (service.html)

const servicepage=document.querySelector(".marq")
if(servicepage){
    const srchinp=document.querySelector(".searchbar input");
    const servcards=document.querySelectorAll(".servicecard");
    if(srchinp && servcards.length>0){
        function service(){
            const srchvalue=srchinp.value.toLowerCase().trim();
            servcards.forEach((card)=>{
               const servname=card.querySelector("h3").textContent.toLowerCase();
               if(servname.includes(srchvalue)){
                card.style.display="block";
               }
               else{
                card.style.display="none";
               }
            });       
        }
       srchinp.addEventListener("input", service);  
    }
}


// book now button  (service.html)

const servcards=document.querySelectorAll(".servicecard");
if(servcards.length>0){
    servcards.forEach((card)=>{
        const booklink=card.querySelector("a");
        if(booklink){
           booklink.addEventListener("click",function(){
                const servname=card.querySelector("h3").textContent.trim();
                localStorage.setItem("selectedservice",servname);
            });
        }
    });
}
// booking page 
const bookform=document.querySelector(".bform");
// select service from previous page 
if(bookform){
    const servselect=document.getElementById("service")
    const selectedserv=localStorage.getItem("selectedservice");
    if(selectedserv && servselect){
        const options=Array.from(servselect.options);
        const matchopt=options.find((opt)=>{
            return selectedserv.toLowerCase().includes(opt.textContent.toLowerCase());
        });
        if(matchopt){
            servselect.value=matchopt.value;
        }
    }
}


// booking form 

if(bookform){
    bookform.addEventListener("submit",(event)=>{
        event.preventDefault();
        const service=document.getElementById("service").value;
        const provider=document.getElementById("provider").value;
        const date=document.getElementById("date").value;
        const time=document.getElementById("time").value;
        const name=document.getElementById("name").value.trim();
        const address=document.getElementById("address").value.trim();
        const contact=document.getElementById("contact").value.trim();
        const notes=document.getElementById("notes").value.trim();
        // field validation 
        if(service===""||
           provider===""||
           date===""||
           time===""||
           name===""||
           address===""||
           contact===""){
            alert("please fill all required fields");
            return;
           }
        //    contact validation 

        // create new booking 
        const booking={
            id:Date.now(),
            service:service,
            provider:provider,
            date:date,
            time:time,
            name:name,
            address:address,
            contact:contact,
            notes:notes,
            status:"pending"
        };
        // get all old bookings 
        let book=JSON.parse(localStorage.getItem("bookings"))||[];
        // add new bookimgs 
        book.push(booking);
        // save all bookings 
        localStorage.setItem("bookings",JSON.stringify(book)); 
        // localStorage.removeItem("bookings");
        alert("Booking confirmed successfully! It is currently pending.");
        // clear form 
        bookform.reset();
        // show updated bookings 
        displaybooking();
    });
}


// display bookings 

function displaybooking(filter="all"){
         const booklist=document.getElementById("booklist");
         if(!booklist){
            return;
         }
        //  get all bookings 
        const booking=JSON.parse(localStorage.getItem("bookings"))||[];
        // no bookings 
        if(booking.length===0){
            booklist.innerHTML="<p> No Bookings available.</p>";
            return;
        }
        // booking filter 
    let bookingfilter;
    if(filter==="all"){
        bookingfilter=booking;
    }else{
        bookingfilter=booking.filter((book)=>{
            return book.status===filter;
        });
    }
    
    // no booking for selectes status 

    if(bookingfilter.length===0){
        booklist.innerHTML="<p>NO"+" "+filter+" "+"bookings available,</p>";
        return;
    }

    // clear old bookings 

    booklist.innerHTML="";
    // display bookings 
    bookingfilter.forEach((book)=>{
        const bookcard=document.createElement("div");
        bookcard.className="bookcard";
        bookcard.innerHTML=`<h3>${book.service}</h3>
        <p><strong>Provider:</strong>${book.provider}</p>
        <p><strong>Date:</strong>${book.date}</p>
        <p><strong>Time:</strong>${book.time}</p>
        <p><strong>Name:</strong>${book.name}</p>
        <p><strong>Contact:</strong>${book.contact}</p>
        <p><strong>Address:</strong>${book.address}</p>
        <p><strong>Notes:</strong>${book.notes||"No additional notes"}</p>
        <p class="bookstatus ${book.status}">Status:${book.status.toUpperCase()}</p>`;
        booklist.appendChild(bookcard);
    });
}


// booking status 

function updatestatus(book){
    const curdate=new Date();
    book.forEach((booking)=>{
       const bookdate=new Date(booking.date+"T"+booking.time);
       if(bookdate<curdate){
        booking.status="completed";
       }
    });
    return book;
}


// booking filter button 

const button=document.querySelectorAll(".bookings");
if(button.length>0){
    button.forEach((but)=>{
        but.addEventListener("click",function(){
            // active class removing 
            button.forEach((btn)=>{
                btn.classList.remove("active");
            });
            // add active class 
            but.classList.add("active");
            // get selected status 
            const status=but.dataset.status;
            // update booking status 
            let booking=JSON.parse(localStorage.getItem("bookings"))||[];
            booking=updatestatus(booking);
            localStorage.setItem("bookings",JSON.stringify(booking));
            // display filtered bookings 
            displaybooking(status);
        });
    });
}


// load bookings when page opens 

if(document.getElementById("booklist")){
    let booking=JSON.parse(localStorage.getItem("bookings"))||[];
    booking=updatestatus(booking);
    localStorage.setItem("bookings",JSON.stringify(booking));
    displaybooking();
}

// profile page (profile.html) 
const profile=document.querySelector(".login");
if(profile){
    const user1=document.getElementById("user1");
    const user2=document.getElementById("user2");
    const pass1=document.getElementById("pass1");
    const pass2=document.getElementById("pass2");
    const subbutton=profile.querySelector("button");
    subbutton.addEventListener("click",()=>{
        if(user1.value.trim()===""||
           user2.value.trim()===""||
           pass1.value.trim()===""||
           pass2.value.trim()===""){
            alert("Please fill all fields.");
            return;
           }
           if(user1.value.trim()!==user2.value.trim()){
            alert("Username does not match.");
            return;
           }
           if(pass1.value!==pass2.value){
            alert("Password does not  match.");
            return;
           }
           alert("Login Successful! 🎉");
    });
}