document.addEventListener("DOMContentLoaded", () => {
    
    const map = L.map('map').setView([-15.7801, -47.9292], 3);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    let temporaryMarker = null;

    map.on('click', (e) => {
        const { lat, lng } = e.latlng;

        if (temporaryMarker) {
            map.removeLayer(temporaryMarker);
        }

        const formHtml = `
            <div class="popup-form">
                <label style="display:block; margin-bottom:5px; font-weight:500;">Escreva sua mensagem:</label>
                <textarea id="story-text" placeholder="Digite aqui..." style="width:100%; height:60px; resize:none; margin-bottom:8px; border:1px solid #ccc; border-radius:4px; padding:5px; font-family:sans-serif;"></textarea>
                <button type="button" id="btn-save-story" style="background:#1298dd; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer; width:100%;">Salvar</button>
            </div>
        `;

        temporaryMarker = L.marker([lat, lng]).addTo(map)
            .bindPopup(formHtml, { closeOnClick: false, autoClose: false })
            .openPopup();

        setTimeout(() => {
            const saveBtn = document.getElementById('btn-save-story');
            if (saveBtn) {
                saveBtn.addEventListener('click', () => {
                    const textarea = document.getElementById('story-text');
                    const message = textarea.value.trim();

                    if (message === "") {
                        alert("Por favor, digite uma mensagem!");
                        return;
                    }

                    map.removeLayer(temporaryMarker);
                    temporaryMarker = null;

                    const permanentMarker = L.marker([lat, lng]).addTo(map);
                    permanentMarker.bindPopup(`<div style="font-family:sans-serif; font-size:14px;">${message}</div>`).openPopup();
                });
            }
        }, 100);
    });
});