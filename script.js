const tests = [
 {id:"mri-brain",name:"MRI Brain Scan",category:"Imaging",price:1200,tag:"POPULAR",symbol:"MRI",image:"images/mri-brain.jpg",desc:"Detailed magnetic resonance imaging of the brain to help your doctor assess neurological concerns.",includes:["MRI scan of the brain","Digital image records","Radiologist report"],duration:"30–45 minutes"},
 {id:"ct-chest",name:"CT Chest Scan",category:"Imaging",price:1000,tag:"IMAGING",symbol:"CT",image:"images/ct-chest.jpg",desc:"A detailed CT scan of the chest to support evaluation of lungs and surrounding structures.",includes:["CT imaging of chest","Digital image records","Radiologist report"],duration:"15–20 minutes"},
 {id:"mri-knee",name:"MRI Knee Scan",category:"Imaging",price:1500,tag:"IMAGING",symbol:"MRI",image:"images/mri-knee.jpg",desc:"Detailed imaging of the knee joint, cartilage, ligaments and surrounding soft tissues.",includes:["MRI scan of one knee","Digital image records","Radiologist report"],duration:"25–40 minutes"},
 {id:"ct-head",name:"CT Head Scan",category:"Imaging",price:900,tag:"QUICK BOOK",symbol:"CT",image:"images/ct-head.jpg",desc:"A CT scan of the head that creates cross-sectional images for clinical assessment.",includes:["CT scan of head","Digital image records","Radiologist report"],duration:"10–15 minutes"},
 {id:"cbc",name:"Complete Blood Count",category:"Pathology",price:350,tag:"BLOOD TEST",symbol:"CBC",image:"images/cbc.jpg",desc:"A routine blood test that measures key components of your blood, including red cells, white cells and platelets.",includes:["Haemoglobin","RBC and WBC counts","Platelet count"],duration:"Sample collection: 5 minutes"},
 {id:"thyroid",name:"Thyroid Profile",category:"Pathology",price:600,tag:"BLOOD TEST",symbol:"T3",image:"images/thyroid.jpg",desc:"A blood test panel that measures thyroid-related hormones to support assessment of thyroid function.",includes:["T3","T4","TSH"],duration:"Sample collection: 5 minutes"},
 {id:"sugar",name:"Blood Sugar (Fasting)",category:"Pathology",price:250,tag:"BLOOD TEST",symbol:"GLU",image:"images/sugar.jpg",desc:"A fasting blood glucose test used to measure blood sugar levels.",includes:["Fasting blood glucose","Laboratory report"],duration:"Sample collection: 5 minutes"},
 {id:"lipid",name:"Lipid Profile",category:"Pathology",price:700,tag:"BLOOD TEST",symbol:"LIP",image:"images/lipid.jpg",desc:"A blood test that measures cholesterol and triglyceride levels for a general lipid assessment.",includes:["Total cholesterol","HDL and LDL","Triglycerides"],duration:"Sample collection: 5 minutes"},
 {id:"lft",name:"Liver Function Test",category:"Pathology",price:800,tag:"BLOOD TEST",symbol:"LFT",image:"images/lft.jpg",desc:"A group of blood tests that provide information about the condition of the liver.",includes:["Bilirubin","Liver enzymes","Protein and albumin"],duration:"Sample collection: 5 minutes"},
 {id:"kidney",name:"Kidney Function Test",category:"Pathology",price:750,tag:"BLOOD TEST",symbol:"KFT",image:"images/kidney.jpg",desc:"A blood test panel that checks markers commonly used to assess kidney function.",includes:["Creatinine","Urea","Uric acid"],duration:"Sample collection: 5 minutes"},
 {id:"vitamin",name:"Vitamin D & B12",category:"Pathology",price:1100,tag:"POPULAR",symbol:"D+B",image:"images/vitamin.jpg",desc:"A combined blood test to measure Vitamin D and Vitamin B12 levels.",includes:["25-OH Vitamin D","Vitamin B12","Laboratory report"],duration:"Sample collection: 5 minutes"},
 {id:"health-basic",name:"Basic Health Check",category:"Health Check",price:999,tag:"HEALTH CHECK",symbol:"♥",image:"images/health-basic.jpg",desc:"A sample preventive screening package with commonly requested basic health markers.",includes:["Complete blood count","Blood sugar","Basic urine examination"],duration:"Sample collection: 10 minutes"}
];
const packages = [
 {id:"family",name:"Family Wellness Plan",category:"FAMILY PACKAGE",price:5000,tag:"FAMILY FAVOURITE",symbol:"♡",desc:"A sample family screening package designed for up to three family members.",includes:["Basic health check for 3 people","CBC and blood sugar","Lipid profile screening","Consultation-ready reports"],featured:true},
 {id:"complete",name:"Complete Care Package",category:"COMPREHENSIVE SCREENING",price:10000,tag:"BEST VALUE",symbol:"✚",desc:"A broader sample package combining selected imaging and pathology services for up to three people.",includes:["Selected MRI / CT screening allocation","Core blood test panel","Liver and kidney function","Reports for 3 people"],featured:false},
 {id:"kids",name:"Little Steps Kids Plan",category:"CHILD HEALTH",price:2500,tag:"FOR LITTLE ONES",symbol:"✿",desc:"A sample child wellness package with age-appropriate basic screening. Actual tests should be confirmed with a clinician.",includes:["Basic blood count","Vitamin screening","Growth and wellness markers","Child-friendly sample collection"],featured:false}
];
let cart=[];
let activeFilter="All";
const rupees=n=>"₹"+Number(n).toLocaleString("en-IN");
const allItems=()=>[...tests,...packages];
function itemById(id){return allItems().find(x=>x.id===id)}
function renderTests(){
 const q=(document.getElementById("searchInput").value||"").toLowerCase();
 const list=tests.filter(x=>(activeFilter==="All"||x.category===activeFilter)&&(x.name+" "+x.category+" "+x.desc).toLowerCase().includes(q));
 document.getElementById("testGrid").innerHTML=list.length?list.map(x=>`<article class="product-card"><div class="product-art"><span class="art-tag">${x.tag}</span>${x.image?`<img class="product-img" src="${x.image}" alt="${x.name}" loading="lazy">`:`<span class="art-symbol">${x.symbol}</span>`}</div><div class="product-info"><span class="product-category">${x.category.toUpperCase()}</span><h3>${x.name}</h3><p>${x.desc}</p><div class="product-bottom"><div class="price">${rupees(x.price)} <small>/ test</small></div><button class="add-small" data-view="${x.id}">View details</button></div></div></article>`).join(""):`<p class="cart-empty">No tests match your search. Try another term.</p>`;
}
function renderPackages(){
 document.getElementById("packageGrid").innerHTML=packages.map(x=>`<article class="package-card ${x.featured?"featured":""}">${x.tag?`<span class="package-badge">${x.tag}</span>`:""}<span class="package-type">${x.category}</span><h3>${x.name}</h3><p>${x.desc}</p><div class="package-includes">${x.includes.slice(0,3).map(t=>`<span>${t}</span>`).join("")}</div><div class="package-bottom"><div class="package-price">${rupees(x.price)} <small>/ package</small></div><button class="add-small" data-view="${x.id}">View details</button></div></article>`).join("");
}
function updateCart(){
 const count=cart.reduce((a,x)=>a+x.qty,0),total=cart.reduce((a,x)=>a+x.price*x.qty,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartSubtotal").textContent=rupees(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div class="cart-line-art">${x.symbol}</div><div><h4>${x.name}</h4><small>${x.qty} × ${rupees(x.price)}</small><br><button class="remove-line" data-remove="${x.id}">Remove</button></div><strong>${rupees(x.price*x.qty)}</strong></div>`).join(""):`<div class="cart-empty">Your cart is waiting for a test or package.<br><br>Explore our services to get started.</div>`;
}
function addToCart(id){
 const item=itemById(id);if(!item)return;const existing=cart.find(x=>x.id===id);if(existing)existing.qty++;else cart.push({...item,qty:1});updateCart();closeModal("productModal");openCart();
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("drawerBackdrop").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("drawerBackdrop").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
function openModal(id){document.getElementById(id).classList.add("show");document.body.style.overflow="hidden"}
function closeModal(id){document.getElementById(id).classList.remove("show");if(!document.querySelector(".modal-backdrop.show"))document.body.style.overflow=""}
function showDetail(id){
 const x=itemById(id);if(!x)return;
 document.getElementById("productDetail").innerHTML=`<div class="detail-layout"><div class="detail-art">${x.image?`<img class="product-img" src="${x.image}" alt="${x.name}">`:`<span class="art-symbol">${x.symbol}</span>`}</div><div class="detail-copy"><span class="product-category">${x.category||x.category.toUpperCase()} · ${x.tag||x.category}</span><h2>${x.name}</h2><p>${x.desc}</p><div class="detail-includes"><b>What's included</b><ul>${x.includes.map(i=>`<li>${i}</li>`).join("")}</ul></div><p><b>Estimated time:</b> ${x.duration||"As per centre availability"}</p><div class="detail-price">${rupees(x.price)}</div><button class="btn btn-primary full-btn" data-add="${x.id}">Add to cart <span>＋</span></button></div></div>`;
 openModal("productModal");
}
function checkout(){
 if(!cart.length){alert("Please add a test or package to your cart first.");return}
 closeCart();const total=cart.reduce((a,x)=>a+x.price*x.qty,0);
 document.getElementById("checkoutItems").innerHTML=cart.map(x=>`<div class="summary-line"><span>${x.name} × ${x.qty}</span><b>${rupees(x.price*x.qty)}</b></div>`).join("");
 document.getElementById("checkoutTotal").textContent=rupees(total);
 const dateInput=document.getElementById("appointmentDate");const today=new Date();dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
 openModal("checkoutModal");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]");if(view){showDetail(view.dataset.view);return}
 const add=e.target.closest("[data-add]");if(add){addToCart(add.dataset.add);return}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);updateCart();return}
 const close=e.target.closest("[data-close]");if(close){closeModal(close.dataset.close);return}
 if(e.target.classList.contains("modal-backdrop"))closeModal(e.target.id);
});
document.getElementById("testFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderTests()});
document.getElementById("searchInput").addEventListener("input",renderTests);
document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;document.getElementById("drawerBackdrop").onclick=closeCart;document.getElementById("goCheckout").onclick=checkout;
document.getElementById("menuToggle").onclick=()=>document.getElementById("mobileMenu").classList.toggle("open");
document.querySelectorAll(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mobileMenu").classList.remove("open")));
document.getElementById("bookingForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;const data=new FormData(e.target);const name=String(data.get("name")||"").trim();const phone=String(data.get("phone")||"").trim();const branch=String(data.get("branch")||"");const date=String(data.get("date")||"");
 const bookingId="AZD-"+Math.random().toString(36).slice(2,8).toUpperCase();
 document.getElementById("successName").textContent=name.split(" ")[0]||"there";
 document.getElementById("confirmationDetails").innerHTML=`<div><span>Booking reference</span><b>${bookingId}</b></div><div><span>Name</span><b>${escapeHtml(name)}</b></div><div><span>Mobile</span><b>${escapeHtml(phone)}</b></div><div><span>Centre</span><b>${escapeHtml(branch)}</b></div><div><span>Appointment date</span><b>${date?new Date(date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"To be confirmed"}</b></div><div><span>Amount</span><b>${rupees(cart.reduce((a,x)=>a+x.price*x.qty,0))}</b></div>`;
 closeModal("checkoutModal");openModal("successModal");cart=[];updateCart();e.target.reset();
});
document.getElementById("finishBooking").onclick=()=>{closeModal("successModal");window.scrollTo({top:0,behavior:"smooth"})};
renderTests();renderPackages();updateCart();
