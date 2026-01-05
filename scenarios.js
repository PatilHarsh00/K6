import http from 'k6/http'
import { check,sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '10s',
    thresholds: {
        http_req_duration: ['p(95)<300'],
        http_req_failed: ['rate<0.01'],         //Rate means percentage
        http_reqs: ['count>20'],      // Count means total number of events
        http_reqs: ['rate>3']           //Here rate means request per sec
    } 
}

export default function () {
    const res = http.get('https://quickpizza.grafana.com/test.k6.io/');

    check(res, {
        'Staus is 200': (r) => r.status === 200,
        'Page is startpage': (r) => r.body.includes('QuickPizza Legacy') === true
    });

    sleep(2);
}