import { sleep } from 'k6';
import http from 'k6/http';

// Soak-test is similar to load test but it runs for longer duration than load test.
export const options = {
    stages: [
        {
            duration: '10s',
            target: 10                 //Ramp up stage, where we are gradually increasing the users. 10% of the total time
        },
        {
            duration: '30s',
            target: 10                 //Constant stage keeping the same load for set amount of time
        },
        {
            duration: '10s',
            target: 0                   //Ramp down stage, gradually decreasing the users. 10% of the total time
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


//Sequence of performance testing
//Smoke >> Load >> Soak >> Stress >> Spike >> Breakpoint