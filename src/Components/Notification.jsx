// components/Notification.jsx
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faExclamationCircle, faInfoCircle } from '@fortawesome/free-solid-svg-icons';

const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info'
};

const NOTIFICATION_STYLES = {
  [NOTIFICATION_TYPES.SUCCESS]: {
    bgColor: 'bg-green-500',
    icon: faCheckCircle
  },
  [NOTIFICATION_TYPES.ERROR]: {
    bgColor: 'bg-red-500',
    icon: faExclamationCircle
  },
  [NOTIFICATION_TYPES.INFO]: {
    bgColor: 'bg-blue-500',
    icon: faInfoCircle
  }
};

const Notification = ({ notification, onDismiss }) => {
  const { type = NOTIFICATION_TYPES.INFO, message, show, duration = 3000 } = notification;
  const { bgColor, icon } = NOTIFICATION_STYLES[type] || NOTIFICATION_STYLES.info;

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onDismiss]);

  if (!show) return null;

  return (
    <div className={`fixed bottom-6 right-6 ${bgColor} text-white py-3 px-6 rounded-lg shadow-xl z-[10000] flex items-center gap-2 transition-all duration-300 ease-in-out opacity-100 translate-y-0`}
         role="alert"
         aria-live="assertive">
      <FontAwesomeIcon icon={icon} />
      <span>{message}</span>
    </div>
  );
};

Notification.propTypes = {
  notification: PropTypes.shape({
    type: PropTypes.oneOf(Object.values(NOTIFICATION_TYPES)),
    message: PropTypes.string.isRequired,
    show: PropTypes.bool.isRequired,
    duration: PropTypes.number
  }).isRequired,
  onDismiss: PropTypes.func.isRequired
};

export default Notification;