import { sleep } from 'k6';
import http from 'k6/http';

// Stress test is similar to load test but we increase the number of users then usual load
export const options = {
    stages: [
        {
            duration: '10s',
            target: 10                 //Ramp up stage, where we are gradually increasing the users
        },
        {
            duration: '30s',
            target: 10                 //Constant stage keeping the same load for set amount of time
        },
        {
            duration: '10s',
            target: 0                   //Ramp down stage, gradually decreasing the users
        },
    ]
}

export default function () {
    http.get('https://quickpizza.grafana.com/test.k6.io/');
    sleep(1);   // wait duration between requests
    http.get('https://quickpizza.grafana.com/contacts.php');
    sleep(2);
    http.get('https://quickpizza.grafana.com/news.php');
    sleep(2);
}