import React from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { NotificationMessage, NotificationType } from '../types';
import { InfoIcon, SuccessIcon, WarningIcon, ErrorIcon, CloseIcon } from './icons';

const ICONS: Record<NotificationType, React.ReactNode> = {
    info: <InfoIcon className="h-6 w-6 text-blue-400" />,
    success: <SuccessIcon className="h-6 w-6 text-green-400" />,
    warning: <WarningIcon className="h-6 w-6 text-yellow-400" />,
    error: <ErrorIcon className="h-6 w-6 text-red-400" />,
};

const Notification: React.FC<{ notification: NotificationMessage, onDismiss: (id: string) => void }> = ({ notification, onDismiss }) => {
    return (
        <div className="bg-gray-800/80 backdrop-blur-md rounded-lg shadow-2xl p-4 flex items-start space-x-4 border border-gray-700 w-full max-w-sm">
            <div>{ICONS[notification.type]}</div>
            <div className="flex-1">
                <h4 className="font-bold text-white">{notification.title}</h4>
                <p className="text-sm text-gray-300">{notification.message}</p>
            </div>
            <button onClick={() => onDismiss(notification.id)} className="text-gray-500 hover:text-white">
                <CloseIcon className="h-5 w-5" />
            </button>
        </div>
    )
}


const NotificationContainer: React.FC = () => {
    const { notifications, removeNotification } = useNotification();

    return (
        <div className="fixed top-20 right-4 z-50 space-y-3 w-full max-w-sm">
            {notifications.map(n => (
                <Notification key={n.id} notification={n} onDismiss={removeNotification} />
            ))}
        </div>
    );
};

export default NotificationContainer;
