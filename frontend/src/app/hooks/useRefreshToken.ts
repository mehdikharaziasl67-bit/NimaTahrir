// "use client";

// import axios from "@/app/utils/axios";
// import useAuth from "./useAuth";

// interface RefreshResponse {
//   accessToken: string;
// }

// const useRefreshToken = () => {
//   const { setAuth } = useAuth();

//   const refresh = async (): Promise<string> => {
//     const response = await axios.get<RefreshResponse>("/refresh", {
//       withCredentials: true,
//     });

//     setAuth((prev) => {
//       console.log("Prev Auth:", JSON.stringify(prev));
//       console.log("New Access Token:", response.data.accessToken);

//       return { ...prev, accessToken: response.data.accessToken };
//     });

//     return response.data.accessToken;
//   };

//   return refresh;
// };

// export default useRefreshToken;
import useAuth from "./auth/useAuth";
import { axiosPrivate } from "@/app/utils/axios";

interface RefreshResponse {
  accessToken: string;
}

const useRefreshToken = (): (() => Promise<string | null>) => {
  const { setAuth, setToken } = useAuth();

  const refresh = async (): Promise<string | null> => {
    try {
      const res = await axiosPrivate.get<RefreshResponse>("/refresh", {
        withCredentials: true,
      });

      const newAccessToken = res.data.accessToken;

      setAuth((prev) => ({ ...prev, accessToken: newAccessToken }));
      setToken(newAccessToken);
      localStorage.setItem("access_token", newAccessToken);

      return newAccessToken;
    } catch (err) {
      console.error("خطا در refresh توکن:", err);
      setAuth({});
      setToken(null);
      localStorage.removeItem("access_token");
      return null;
    }
  };

  return refresh;
};

export default useRefreshToken;

