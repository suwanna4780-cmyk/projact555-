export function homepage() {
document.querySelector('#app').innerHTML = `

<h1 class="text-3xl font-bold">ร้านอาหารรสเด็ด</h1>
<p class="mt-2 text-slate-600">ยินดีต้อนรับเข้าสู่หน้าร้านออนไลน์ของเรา</p>
<a href="/cart"
class="mt-6 inline-block rounded-lg
bg-sky-700 px-6 py-3 text-white">
ไปหน้าเมนูของร้าน
</a>
`
}