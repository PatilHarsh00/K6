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
  let crocId = 9;

  // Delete Croc
  let updatedInfo = http.del(
    `http://localhost:8000/my/crocodiles/${crocId}/`, null,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  // Verifying delete successful
  check(updatedInfo, {
    'status is 204': (r) => r.status === 204
  })
}
