const firebaseConfig = {
        apiKey: "AIzaSyC3PXKxwi0od2snCfgu634YlzuCTRLKJ38",
        authDomain: "farebasedekha.firebaseapp.com",
        databaseURL: "https://farebasedekha-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "farebasedekha",
        storageBucket: "farebasedekha.firebasestorage.app",
        messagingSenderId: "1018669114855",
        appId: "1:1018669114855:web:68955090b570bf74780942",
        measurementId: "G-BYWWBJHJG0"
    };

    firebase.initializeApp(firebaseConfig);
    export const db = firebase.database();

export function formattedPhone(phone) {
    let clean = phone.trim();
    if (clean.charAt(0) === '+') {
        clean = clean.slice(1);
    }

    for (let i = 0; i < clean.length; i++) {
        if (clean.charAt(i) < '0' || clean.charAt(i) > '9') {
            return 'Формат неправильний!';
        }
    }

    if (clean.length === 10 && clean.slice(0, 1) === '0') {
        clean = '38' + clean;
    } else if (clean.length === 11 && clean.slice(0, 2) === '80') {
        clean = '3' + clean;
    } else if (clean.length === 12 && clean.slice(0, 3) === '380') {
    } else {
        return 'Формат неправильний!';
    }

    let operator = clean.slice(2, 5);
    let part1 = clean.slice(5, 8);
    let part2 = clean.slice(8, 12);

    return '+38 (' + operator + ') ' + part1 + '-' + part2;
}