import http from 'k6/http'

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<1000'],
        'http_req_duration{status: 201}': ['p(95)<1000'],  //custom-tag
    } 
}


export default function () {
    http.get('https://ec8a2f6f8d954ae391d7b06ff3526bf1.api.mockbin.io/');
    http.get('https://08e303fe0a2e49f88e087d6c2dc3c880.api.mockbin.io/');

}