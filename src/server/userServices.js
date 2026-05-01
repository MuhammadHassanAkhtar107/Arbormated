import axios from 'axios';
import API_CODES from '../constants/apiStatusCodes';
import SDK from '../../env';
import setCookie from '../util/setCookies';
import getCookie from '../util/getCookiesByName';
let token = '';
class UserService {
  static async getToken() {
    const ptoken = await getCookie('authFarmer');
    token = ptoken.value;
    return token;
  }

  static async loginUser(email, password) {
    try {
      const response = await axios.post(`${SDK.baseUrl}/auth/login`, {
        email,
        password,
      });
      const {status} = response.data;

      if (status === 202) {
        return {status: 202}; // Returning status 202 explicitly
      }

      if (status === API_CODES.API_STATUS_CODES.SUCCESS) {
        await setCookie('authFarmer', response.data.data, 1);
        return {status, tokendata: response.data.data};
      } else {
        return {status: API_CODES.API_STATUS_CODES.AUTHORIZATION_FAILED};
      }
    } catch (error) {
      return {status: API_CODES.API_STATUS_CODES.AUTHORIZATION_FAILED};
    }
  }

  static async checkSession() {
    try {
      const response = await axios.get(`${SDK.baseUrl}/user/session-status`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.status;
    } catch (error) {
      return error;
    }
  }
  static async getProfile() {
    try {
      const ptoken = await getCookie('authFarmer');
      token = ptoken.value;
      const response = await axios.get(`${SDK.baseUrl}/user/view/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      return API_CODES.API_STATUS_CODES.AUTHORIZATION_FAILED;
    }
  }
  static async updateProfile(formData) {
    try {
      const res = await axios.post(
        `${SDK.baseUrl}/user/update-profile`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      throw error;
    }
  }
  static async updateNewPassword(oldPassword, newPassword) {
    try {
      const formData = new FormData();
      formData.append('oldPassword', oldPassword);
      formData.append('newPassword', newPassword);

      const res = await axios.post(
        `${SDK.baseUrl}/user/update-password`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      return res;
    } catch (error) {
      return error;
    }
  }

  static async getOtp(email, otp) {
    try {
      const res = await axios.post(`${SDK.baseUrl}/auth/2fa/verify/`, null, {
        params: {
          email: email,
          otp: otp,
        },
      });
      return res.data;
    } catch (error) {
      return error;
    }
  }

  static async updatePassword(email, otp, password) {
    try {
      const res = await axios.post(`${SDK.baseUrl}/user/reset-password`, {
        email,
        otp,
        password,
      });
      return res;
    } catch (error) {
      return error;
    }
  }
  static async registerProfile(
    firstName,
    lastName,
    email,
    password,
    signupType,
  ) {
    try {
      const res = await axios.post(`${SDK.baseUrl}/auth/register`, {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
        signupType: signupType,
      });
      return res;
    } catch (error) {
      return error;
    }
  }
  static async logoutUser() {
    try {
      const data = {user: 1};
      const response = await axios.post(`${SDK.baseUrl}/user/logout`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async getFarmerFarms() {
    try {
      const response = await axios.get(`${SDK.baseUrl}/farmer/farms`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async updateAttachment(formData) {
    try {
      const res = await axios.post(
        `${SDK.baseUrl}/farmer/resolveAlert`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      throw error;
    }
  }
  static async getNotifications(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/view-notifications/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async getAlerts(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/view-alerts/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async updateNotifications(
    lineId,
    moduleType,
    moduleId,
    errorFlag,
    readFlag,
    resolvedFlag,
  ) {
    try {
      const res = await axios.put(
        `${SDK.baseUrl}/farmer/update-alert`,
        {
          Id: lineId,
          moduleType: moduleType,
          moduleId: moduleId,
          errorFlag: errorFlag,
          readFlag: readFlag,
          resolvedFlag: resolvedFlag,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      return error;
    }
  }
  static async updateNotificationsResolved(
    Id,
    // moduleType,
    // moduleId,
    readFlag,
    resolvedFlag,
  ) {
    try {
      const res = await axios.put(
        `${SDK.baseUrl}/farmer/update-alert`,
        {
          Id: Id,
          // moduleType: moduleType,
          // moduleId: moduleId,
          readFlag: readFlag,
          resolvedFlag: resolvedFlag,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      return error;
    }
  }
  // static async NotificationsResolvedNewOne(IdNew, filePaths, isDescription) {
  // try {
  //  const res = await axios.post(`${SDK.baseUrl}/farmer/resolveAlert`, {
  //   alertId: IdNew,
  //   attachments: filePaths,
  //   description: isDescription,
  //  });
  //  return res;
  // } catch (error) {
  //  return error;
  // }
  // }
  static async deleteAlerts(Ids) {
    const idsString = Ids.join(',');
    try {
      const response = await axios.delete(
        `${SDK.baseUrl}/farmer/delete-alerts/${idsString}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data.message;
    } catch (error) {
      return error.response.data.message;
    }
  }
  static async getAlertsbyId(selectedAlertId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/resolveAlert/${selectedAlertId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async getFarmerAlerts(selectedAlertId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/view-alerts/${selectedAlertId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      return error;
    }
  }
  static async getCurrentWeather(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/farm/weather/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data.data;
    } catch (error) {
      return error;
    }
  }
  static async getWeatherForecast(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/farm/weather/forecast/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data.data;
    } catch (error) {
      return error;
    }
  }
  static async getWeatherHistory(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/farm/weather/history/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data.data;
    } catch (error) {
      return error;
    }
  }

  static async getWeatherStation(selectedFarmId) {
    try {
      const response = await axios.get(
        `${SDK.baseUrl}/farmer/farm/weather/station/${selectedFarmId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data;
    } catch (error) {
      return error;
    }
  }

  static async NotificationsResolvedNewOne(IdNew, filePaths, isDescription) {
    try {
      const res = await axios.post(
        `${SDK.baseUrl}/farmer/resolveAlert`,
        {
          alertId: IdNew,
          attachments: filePaths, // Ensure this is formatted correctly
          description: isDescription,
        },
        {
          headers: {
            'Content-Type': 'application/json', // Sending JSON data
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      throw error;
    }
  }

  static async updateFieldalert(formData) {
    try {
      const res = await axios.post(`${SDK.baseUrl}/farmer/alert`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      return res;
    } catch (error) {
      throw error;
    }
  }

  static async updateTurbinePressure(Id, pressure, targetedRPM, status) {
    try {
      const res = await axios.put(
        `${SDK.baseUrl}/farmer/update-pump`,
        {
          Id,
          pressure,
          targetedRPM,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      return error;
    }
  }
  static async updateLineFunctions(
    setBlockId,
    setLineId,
    switchline,
    switchType,
    startingTime,
    stopingTime,
    irrigationTime,
  ) {
    try {
      const res = await axios.put(
        `${SDK.baseUrl}/farmer/update-line`,
        {
          blockId: setBlockId,
          Id: setLineId,
          status: switchline,
          type: switchType,
          startingTime: startingTime,
          stopingTime: stopingTime,
          irrigationTime: irrigationTime,
        },

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return res;
    } catch (error) {
      return error;
    }
  }

  static async blockSwitch(data) {
    try {
      const res = await axios.put(`${SDK.baseUrl}/farmer/block/switch`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res;
    } catch (error) {
      return error;
    }
  }
  static async getFarmerDashboard() {
    try {
      const response = await axios.get(`${SDK.baseUrl}/farmer/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      return error;
    }
  }
}

export default UserService;
