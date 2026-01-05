import http from 'k6/http';
import { sleep } from 'k6';
import exec from 'k6/execution';

export const options = {
    vus: 10,
    duration: '60s'
}

export function setup () {
    let res = http.get('https://quickpizza.grafan.com/test.k6.io/status');
    if(res.error) {
        exec.test.abort(`Abort testing the application is down ${res.status}`)
    }
}

export default function () {
    http.get('https://quickpizza.grafan.com/test.k6.io/status');
    sleep(1);
}