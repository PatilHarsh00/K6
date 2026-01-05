import { check } from "k6";
import http from "k6/http";

export default function () {
    const body = JSON.stringify({
      username: "Tester",
      password: "qa1234",
    });

    const params = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    let res = http.post("http://localhost:8000/auth/token/login/", body, params);
    let accessToken = res.json().access;      // To get the access token from the response

    const newCroc = JSON.stringify({
      name: "Cutie",
      sex: "F",
      date_of_birth: "2000-02-27",
    });

  res = http.post(
    "http://localhost:8000/my/crocodiles/", 
    newCroc, 
    {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    }
  });

  let newCrocId = res.json().id;

  res = http.get(`http://localhost:8000/my/crocodiles/${newCrocId}/`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  check(res, {
    'status is 200' : (r) => r.status === 200,
    'crocodile id' : (r) => r.json().id === newCrocId
  });
}
