import { createApi } from "@reduxjs/toolkit/query/react";
import axios from "axios";

const axiosBaseQuery =
  ({ baseUrl }) =>
  async ({ url, method, data, params, headers }) => {
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
      });
      return { data: result.data };
    } catch (axiosError) {
      return {
        error: {
          status: axiosError.response?.status,
          data: axiosError.response?.data || axiosError.message,
        },
      };
    }
  };

export const apiSlice = createApi({
  reducerPath: "atombergApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "https://api.developer.atomberg-iot.com",
  }),
  endpoints: (builder) => ({
    getAccessToken: builder.mutation({
      query: ({ apiKey, refreshToken }) => ({
        url: "/v1/get_access_token",
        method: "GET",
        headers: {
          "x-api-key": apiKey,
          Authorization: `Bearer ${refreshToken}`,
        },
      }),
    }),

    getDevices: builder.query({
      query: ({ apiKey, accessToken }) => ({
        url: "/v1/get_list_of_devices",
        method: "GET",
        headers: {
          "x-api-key": apiKey,
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    }),

    getDeviceState: builder.query({
      query: ({ apiKey, accessToken, deviceId }) => ({
        url: "/v1/get_device_state",
        method: "GET",
        params: { device_id: deviceId },
        headers: {
          "x-api-key": apiKey,
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    }),

    sendCommand: builder.mutation({
      query: ({ apiKey, accessToken, deviceId, command }) => ({
        url: "/v1/send_command",
        method: "POST",
        data: {
          device_id: deviceId,
          command,
        },
        headers: {
          "x-api-key": apiKey,
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    }),
  }),
});

export const {
  useGetAccessTokenMutation,
  useGetDevicesQuery,
  useGetDeviceStateQuery,
  useSendCommandMutation,
} = apiSlice;
