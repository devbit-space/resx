import { deleteCookie, getCookies, setCookie } from "./cookie";
import { decrypt } from "./jwt";
import { getClientMetadata } from "../lib/clientMetadata";

type ApiRequestPath = RequestInfo | URL;

type ApiRequestInit = RequestInit & {
  params?: object;
  isAuth?: boolean;
  isFile?: boolean;
  version?: "v2" | "v1";
};

export const stringify = (params: object): string => {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        query.append(key, item);
      }
    } else if (value !== null && value !== "") {
      query.append(key, value);
    }
  }

  return `${query}`;
};

class Api {
  baseUrl?: string;
  baseUrl_V2?: string;
  isRefreshing?: boolean;

  constructor() {
    this.baseUrl = process.env.BACKEND_API_URL;
    this.baseUrl_V2 = process.env.BACKEND_API_URL_V2;
    this.isRefreshing = false;
  }

  get(path: ApiRequestPath, opts: ApiRequestInit = {}) {
    return this.request(opts?.params ? `${path}?${stringify(opts.params)}` : path, { ...opts });
  }

  post(path: ApiRequestPath, opts: ApiRequestInit = {}) {
    return this.request(path, {
      ...opts,
      method: "POST",
      body: opts.params as BodyInit,
    });
  }

  put(path: ApiRequestPath, opts: ApiRequestInit = {}) {
    return this.request(path, {
      ...opts,
      method: "PUT",
      body: opts.params as BodyInit,
    });
  }

  delete(path: ApiRequestPath, opts: ApiRequestInit = {}) {
    return this.request(path, {
      ...opts,
      method: "DELETE",
      body: opts.params as BodyInit,
    });
  }

  async request(path: ApiRequestPath, opts: ApiRequestInit = {}) {
    let token;
    if (opts.isAuth) {
      while (this.isRefreshing);

      const [accessToken, refreshToken] = await getCookies(["userAccessToken", "userRefreshToken"]);

      const payload = await decrypt(accessToken ?? "");

      if (!refreshToken) {
        return Promise.reject({
          status: 401,
          data: {
            message: "You are not logged in",
          },
        });
      }

      token = accessToken;

      if (!payload || (payload.exp ?? 0) < Date.now() / 1000 - 5) {
        const url = new URL(`${opts.version === "v2" ? this.baseUrl_V2 : this.baseUrl}/auth/refreshToken`);

        this.isRefreshing = true;
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refreshToken }),
          cache: "no-cache",
        });
        this.isRefreshing = false;

        if (response.ok) {
          const res = await response.json();
          await setCookie("userAccessToken", res.accessToken);
          token = res.accessToken;
        } else {
          const res = await response.json().catch(() => "Error");
          if (response.status === 401) {
            deleteCookie("userRefreshToken");
            deleteCookie("userAccessToken");
          }

          return Promise.reject({
            ...res,
            status: response.status,
          });
        }
      }
    }

    // Construct the full URL
    const fullUrl = path.toString().includes("http")
      ? path
      : `${opts.version === "v2" ? this.baseUrl_V2 : this.baseUrl}/${path}`;

    // Prepare headers
    const headers = {
      ...opts.headers,
      ...(opts.isAuth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...(!opts.isFile ? { Accept: "application/json", "Content-Type": "application/json" } : {}),
      // Add client metadata header to all requests
      "X-Client-Meta": getClientMetadata(),
    };

    // Prepare body
    let requestBody = undefined;
    if (opts.body) {
      requestBody = opts.isFile ? opts.body : JSON.stringify(opts.body);
    }

    // Make the request
    const response = await fetch(fullUrl, {
      method: opts.method,
      headers: headers,
      ...(requestBody ? { body: requestBody } : {}),
      next: {
        revalidate: 0,
        ...opts.next,
      },
    });

    if (response.ok) {
      const responseData = await response.json().catch(() => "No content");
      return responseData;
    }

    const res = await response.json().catch(() => "Error");

    return Promise.reject({
      ...res,
      status: response.status,
    });
  }
}

export const api = new Api();
