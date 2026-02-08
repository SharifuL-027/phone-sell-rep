const loadphone = async() =>{
    const res = await fetch('https://openapi.programming-hero.com/api/phones?search=iphone')
    const data = await res.json();
    const phones = data.data;
    phoneCard(phones);
}
const phoneCard = (phones)=>{
    const phonecontainer = document.getElementById('phone-container');
    phones.forEach(phone => {
        const phonec =document.createElement('div')
        phonec.classList =`card bg-base-100 w-96 shadow-sm`
        phonec.innerHTML = `
        <figure class="px-10 pt-10">
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes"
      class="rounded-xl" />
  </figure>
  <div class="card-body items-center text-center">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
        `
        phonecontainer.appendChild(phonec)
    });
}

loadphone();