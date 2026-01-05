import { sleep } from 'k6';
import http from 'k6/http';

// Spike test consist of only 2 stages where it reaches the peak and gradually the load decreases
export const options = {
    stages: [
        {
            duration: '2m',
            target: 1000
        },
        {
            duration: '1m',
            target: 0               
        },
    ]
}

export default function () {
    http.get('https://quickpizza.grafana.com/test.k6.io/');
    sleep(1);
}