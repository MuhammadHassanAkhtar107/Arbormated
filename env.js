const env = 'production';
// const env = 'development';
const alertImages = 'https://cdn.arbormated.com';
const baseUrl =
  env === 'production'
    ? 'https://backend.arbormated.com'
    : 'http://localhost:8080';
const SDK = {
  baseUrl,
  baseUrlFrontend: 'https://backend.arbormated.com',
  imagesCDN: {
    profileImages: `${baseUrl}/images/profile`,
    ticketsImages: `${baseUrl}/images/tickets`,
    alertsImages: `${alertImages}`,
    resolvedAlertsFiles: `${baseUrl}/images/resolvedAlerts`,
  },
};
export default SDK;

// https://backend.arbormated.com
