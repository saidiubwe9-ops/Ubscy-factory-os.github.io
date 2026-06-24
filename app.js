// ====== 1. USIMAMIZI WA MENU YA CHINI (BOTTOM NAVIGATION) ======
// Kodi hii inatambua unapobonyeza icon tofauti za chini na kubadili muonekano kuwa "Active"
document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            // Ondoa hali ya 'active' kwenye icon iliyopita
            document.querySelector(".nav-item.active")?.classList.remove("active");
            
            // Weka hali ya 'active' kwenye icon uliyobonyeza sasa hivi
            item.classList.add("active");
            
            // Hapa unaweza kuongeza kodi ya kubadili kurasa baadaye
            const ukurasa = item.querySelector("p").innerText;
            console.log("Umehamia ukurasa wa: " + ukurasa);
        });
    });
});

// ====== 2. USIMAMIZI WA KALKULETA YA MAUZO NA FAIDA ======
// Kodi hii inafanya kazi pale unapobonyeza kitufe cha "PIGA HESABU"
function pigaHesabu(idadi, beiYaKuuza, gharamaUzalishaji) {
    // 1. Tafuta jumla ya mauzo
    const jumlaMauzo = idadi * beiYaKuuza;
    
    // 2. Tafuta jumla ya gharama za uzalishaji
    const jumlaGharama = idadi * gharamaUzalishaji;
    
    // 3. Tafuta faida (Mauzo ya Leo - Gharama zilizotumika)
    const faida = jumlaMauzo - jumlaGharama;
    
    return {
        mauzo: jumlaMauzo,
        faida: faida
    };
}

// Mfano wa jinsi ya kutumia hesabu hiyo na kusasisha kwenye kadi za Dashibodi:
// (Kodi hii itatumika pindi utakapounganisha fomu yako ya kikokotoo)
function sasishaDashibodi(idadiBidhaa, beiKilaMoja, gharamaKilaMoja) {
    const matokeo = pigaHesabu(idadiBidhaa, beiKilaMoja, gharamaKilaMoja);
    
    // Inabadilisha namba zilizopo kwenye kadi za mauzo na faida zionekane mpya
    // Inatafuta sehemu zenye TSH na kuweka majibu mapya
    const kadiYaMauzo = document.querySelector(".stat-card:nth-child(1) h3");
    const kadiYaFaida = document.querySelector(".stat-card:nth-child(2) h3");
    
    if(kadiYaMauzo && kadiYaFaida) {
        kadiYaMauzo.innerText = `TSH ${matokeo.mauzo.toLocaleString()}`;
        kadiYaFaida.innerText = `TSH ${matokeo.faida.toLocaleString()}`;
    }
}
