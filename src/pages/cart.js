export function cart() {
document.querySelector('#app').innerHTML = `
<div class="w-96 h-96 rounded-xl border-2 border-white bg-cover bg-center"
     style="background-image: url('/src/assets/images.jpg');">
</div>
<div class="bg-no-repeat p-8 w-96 h-96 rounded-xl border-2 border-white bg-cover bg-center float-right -mt-96"
     style="background-image: url('/src/assets/ผัดไทย-1024x683.jpg');">
</div>
<h1 class="text-3xl font-bold">หน้าเมนูอาหาร</h1>
<p class="mt-2 text-slate-600">เมนูที่ร้านแนะนำมากที่สุด</p>
<a href="/profile"
class="mt-6 inline-block rounded-lg
bg-sky-700 px-6 py-3 text-white">
ไปหน้าโปรไฟล์ร้าน
</a>
`
}