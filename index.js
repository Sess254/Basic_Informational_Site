const http = require('http');
const fs = require('fs');



const server = http.createServer((req, res) => {
    console.log('request made')

    //set headers
    res.setHeader('Content-Type', 'text/html');

    let path = './';

    switch(req.url) {
        case '/':
            path += 'index.html';
            break;
        case '/about':
            path += 'about.html';
            break;
        case '/contact-me':
            path += 'contact-me.html';
            break;
        default:
            path += '404.html';
            break;
    }

    fs.readFile(path, (err, data) => {
        if (err) {
            console.log(err);
            res.end();
        }
        res.end(data);
    });
});


server.listen(8080, 'localhost', () => {
    console.log('Listenin for requests on port 8080');
})