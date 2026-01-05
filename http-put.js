import { check } from "k6";
import http from "k6/http";

export default function () {
  const login = JSON.stringify({
    username: "Tester",
    password: "qa1234",
  });

  // Get the access token
  let getToken = http.post("http://localhost:8000/auth/token/login/", login, {
    headers: { "Content-Type": "application/json" },
  });
  let accessToken = getToken.json().access;

  // Croc id and updated info
  let crocId = 13;
  const updatedCroc = JSON.stringify({
    name: "Updated Tram",
    sex: "M",
    date_of_birth: "2000-02-27",
  });

  // Updated request
  let updatedInfo = http.put(
    `http://localhost:8000/my/crocodiles/${crocId}/`,
    updatedCroc,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  // Verifying updated detail
  check(updatedInfo, {
    'status is 200': (r) => r.status === 200,
    'Croc Updated name': (r) => r.json().name === 'Updated Tram'
  })
}
