import { sleep } from 'k6';
import http from 'k6/http';

// Soak-test is similar to load test but it runs for longer duration than load test.
export const options = {
    stages: [
        {
            duration: '5m',
            target: 1000                
        },
        {
            duration: '24h',
            target: 1000               // Constant stage is longer compared to the load test  
        },
        {
            duration: '5m',
            target: 0                  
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