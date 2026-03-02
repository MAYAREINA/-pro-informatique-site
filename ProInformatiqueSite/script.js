document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Récupération des valeurs
    const name = document.getElementById('name').value.trim();
    const service = document.getElementById('service').value;
    const details = document.getElementById('details').value.trim();

    // Validation simple
    if (name === "" || service === "") {
        alert("Veuillez remplir les champs obligatoires.");
        return;
    }

    // Paramètres WhatsApp
    const phone = '221771101178'; 
    
    // Construction du message avec un formatage propre
    const message = `*NOUVELLE COMMANDE - PRO TEXTES*%0A%0A` +
                    `👤 *Client :* ${name}%0A` +
                    `🛠️ *Service :* ${service}%0A` +
                    `📝 *Détails :* ${details || 'Aucun détail supplémentaire'}%0A%0A` +
                    `_Envoyé depuis le site web_`;

    const whatsappURL = `https://wa.me/${phone}?text=${message}`;

    // Ouvrir dans un nouvel onglet
    window.open(whatsappURL, "_blank");
});

// Petit effet de scroll fluide pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});