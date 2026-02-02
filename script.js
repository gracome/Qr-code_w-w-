function downloadVCard() {
    const companyName = document.querySelector('h1').innerText;
    const presentation = document.querySelector('.company-presentation p').innerText;
    
    const contact = {
        firstName: "Contact",
        lastName: companyName,
        organization: companyName,
        phone: "+33123456789", // Placeholder
        email: "hello@entreprise.com",
        url: window.location.href
    };

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.firstName} ${contact.lastName}
ORG:${contact.organization}
TEL;TYPE=CELL:${contact.phone}
EMAIL:${contact.email}
URL:${contact.url}
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${contact.firstName}_${contact.lastName}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mobile view ready');
});
