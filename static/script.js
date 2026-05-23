const socket = io({
    auth: {
        cookie: document.cookie
    }
});
const messages = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('input');
const logout = document.getElementById('logout');

logout.addEventListener('click', (e) => {
    document.cookie = 'token=; Max-Age=0';
    location.assign('/login');
});

socket.on('all_messages', function(msgArray) {
    msgArray.forEach(msg => {
        let item = document.createElement('li');
        item.textContent = msg.login + ': ' + msg.content;
        messages.appendChild(item);
    });
    window.scrollTo(0, document.body.scrollHeight);
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (this.input.value) {
        socket.emit('new_message', input.value);
        input.value = '';
    } 
});


socket.on('message', function(msg)  {
        let item = document.createElement('li');
        item.textContent = msg;
        messages.appendChild(item);
        window.scrollTo(0, document.body.scrollHeight);
});        

function guarded(req, res) {
    const credentionals = getCredentionals(req.headers?.cookie);
    if(!credentionals) {
        res.writeHead(302, {'Location': '/register'});
    }
    if(req.method === 'GET') {
        switch(req.url) {
            case '/': return res.end(indexHtmlFile);
            case '/script.js': return res.end(scriptFile);
        }
    }
    res.writeHead(400);
    return res.end('Error 404');
}