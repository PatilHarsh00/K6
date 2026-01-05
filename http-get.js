import { check } from 'k6';
import http from 'k6/http';

export default function () {
    let res = http.get('http://localhost:8000/public/crocodiles/');

    const croc = res.json();
    const crocName = croc[0].name
    
    res = http.get(`http://localhost:8000/public/crocodiles/${croc[0].id}`);

    check(res, { 
        'status is 200' : (r) => r.status = 200,
        'crocodile name' : (r) => r.json().name === crocName
    })
}