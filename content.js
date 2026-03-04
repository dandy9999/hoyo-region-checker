const apiUrl = "https://passport-api-sg.hoyoverse.com/account/ma-passport/token/verifyCookieToken";

async function getRegion() {
    try {
        // Kita ganti nembaknya pakai metode POST biar API-nya nggak nolak
        const response = await fetch(apiUrl, {
            method: 'POST', 
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({}), // Tambahkan body kosong sebagai syarat POST
            credentials: 'include' 
        });

        const data = await response.json();

        if (data && data.data && data.data.user_info && data.data.user_info.country) {
            showRegionBadge(data.data.user_info.country);
        } else {
            console.log("Region belum terbaca, balasan API:", data);
        }
    } catch (error) {
        console.error("Gagal mengambil data region:", error);
    }
}

function showRegionBadge(countryCode) {
    if (document.getElementById('hoyo-region-badge')) return;

    let countryName = countryCode;
    try {
        const regionNames = new Intl.DisplayNames(['id'], { type: 'region' });
        countryName = regionNames.of(countryCode);
    } catch (e) {}

    const badge = document.createElement('div');
    badge.id = 'hoyo-region-badge';
    badge.style.position = 'fixed';
    badge.style.bottom = '20px';
    badge.style.right = '20px';
    badge.style.padding = '15px 25px';
    badge.style.backgroundColor = '#3b4354';
    badge.style.color = '#ffffff';
    badge.style.borderRadius = '8px';
    badge.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
    badge.style.zIndex = '999999';
    badge.style.fontFamily = 'Arial, sans-serif';
    badge.style.fontWeight = 'bold';
    badge.style.fontSize = '16px';
    
    badge.innerHTML = `🌍 Region Akun: <span style="color: #ffcc32;">${countryName} (${countryCode})</span>`;
    
    document.body.appendChild(badge);
}

setTimeout(getRegion, 3000);