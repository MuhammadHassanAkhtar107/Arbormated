import moment from 'moment';

export const formatTimeDifference = createdAt => {
  const now = moment();
  const messageTime = moment(createdAt);
  const diffInMinutes = now.diff(messageTime, 'minutes');
  const diffInHours = now.diff(messageTime, 'hours');
  const diffInDays = now.diff(messageTime, 'days');
  const diffInMonths = now.diff(messageTime, 'months');
  const diffInYears = now.diff(messageTime, 'years');

  if (diffInYears >= 1) {
    return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
  } else if (diffInMonths >= 12) {
    return `1 year ago`;
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
  } else if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  } else if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  } else if (diffInDays >= 28 && diffInDays < 30) {
    return `4 weeks ago`;
  } else if (diffInDays < 30) {
    return `${Math.floor(diffInDays / 7)} week${
      Math.floor(diffInDays / 7) > 1 ? 's' : ''
    } ago`;
  } else {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  }
};
