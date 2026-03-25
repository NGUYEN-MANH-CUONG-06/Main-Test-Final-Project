import axios from "axios";

export const api = axios.create({
  // apiClient: instance của axios dùng để gọi API
  baseURL: import.meta.env.VITE_API_BASE_URL,
  // Mọi request từ apiClient
  // đều được thêm baseURL này vào phía trước endpoint
  // vd: khi mình gọi apiClient.get("/user/me"); thì nó sẽ tự động ghép link đó vào trước /user/me
  headers: {
    "Content-Type": "application/json",
  },
  // Mặc định gửi dữ liệu dưới dạng JSON
  // để server có thể parse đúng định dạng
  timeout: 10000, // Timeout sau 10 giây
  // Nếu request quá 10 giây mà chưa có response
  // Axios sẽ tự động hủy request
  //withCredentials: true,
  //Cho phép gửi cookie
  //Cần nếu backend dùng refreshToken trong cookie
});

api.interceptors.request.use(
  (config) => {
    // Trước khi gửi request, mình sẽ lấy accessToken từ localStorage
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      // Nếu có accessToken, mình sẽ thêm nó vào header Authorization
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    // Nếu có lỗi xảy ra khi tạo request, mình sẽ trả về lỗi đó
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    // Nếu request thành công, mình sẽ trả về response
    return response;
  },
  (error) => {
    // Nếu có lỗi xảy ra khi nhận response, mình sẽ trả về lỗi đó
    return Promise.reject(error);
  },
);
