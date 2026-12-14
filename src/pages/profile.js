export function profilepage() {
document.querySelector('#app').innerHTML = `

<h1 class="text-3xl font-bold">โปรไฟล์เจ้าของร้าน</h1>
<p class="mt-2">ชื่อ: [นาย ธนกร ดีลาดรัมย์]</p>
<p>สาขา: เทคโนโลยีสารสนเทศ</p>
<a href="/admin" class="mt-6 inline-block rounded-lg
bg-sky-700 px-6 py-3 text-white">
ไปหน้าแอดนิน
</a>
`
}