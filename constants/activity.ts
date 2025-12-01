import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { Activity } from "../types/activity";

export const activities: Activity[] = [
    {
        id: 1,
        user: 'Sarah Johnson',
        action: 'Completed order',
        orderNumber: '#12345',
        amount: '$234.00',
        time: '5 minutes ago',
        status: 'completed',
    },
    {
        id: 2,
        user: 'Michael Chen',
        action: 'New user registration',
        orderNumber: '',
        amount: '',
        time: '12 minutes ago',
        status: 'pending',
    },
    {
        id: 3,
        user: 'Emily Davis',
        action: 'Completed order',
        orderNumber: '#12344',
        amount: '$456.00',
        time: '23 minutes ago',
        status: 'completed',
    },
    {
        id: 4,
        user: 'James Wilson',
        action: 'Cancelled order',
        orderNumber: '#12343',
        amount: '$123.00',
        time: '1 hour ago',
        status: 'cancelled',
    },
    {
        id: 5,
        user: 'Lisa Anderson',
        action: 'Completed order',
        orderNumber: '#12342',
        amount: '$789.00',
        time: '2 hours ago',
        status: 'completed',
    },
];

export const statusConfig = {
    completed: {
        icon: CheckCircle,
        class: 'bg-green-100 text-green-600',
        label: 'Completed',
    },
    pending: {
        icon: Clock,
        class: 'bg-yellow-100 text-yellow-600',
        label: 'Pending',
    },
    cancelled: {
        icon: XCircle,
        class: 'bg-red-100 text-red-600',
        label: 'Cancelled',
    },
};
