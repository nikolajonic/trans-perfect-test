import type { User } from "../types/user";

const BASE_API_URL = "https://jsonplaceholder.typicode.com"; // This should be moved to env file, but i will keep it here since this is open api

class UserApiService {
  static getAllUsers(): Promise<User[]> {
    return new Promise((resolve, reject) => {
      const http_req = new XMLHttpRequest();

      http_req.open("GET", `${BASE_API_URL}/users`, true);

      http_req.onload = function () {
        if (http_req.status === 200) {
          const data = JSON.parse(http_req.responseText);
          console.log(data);
          const users: User[] = data.map((item: any) => ({
            id: item.id,
            username: item.username,
            email: item.email,
            phone: item.phone,
            address: item.address,
            website: item.website,
            company: item.company,
          }));
          resolve(users);
        } else {
          console.error("Something went wrong");
          reject(http_req.statusText);
        }
      };
      http_req.send();
    });
  }
}

export default UserApiService;
