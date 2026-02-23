// fontend data 
function getBanglaDate() {
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const date = new Date('2026-02-22'); // নির্দিষ্ট তারিখ
    const banglaDate = date.toLocaleDateString('bn-BD', options); // বাংলা ফরম্যাটে তারিখ
    document.getElementById('date').textContent = `${banglaDate}`; // p tag এ তারিখ দেখাবে
}
window.onload = getBanglaDate; 
// fontend data 
