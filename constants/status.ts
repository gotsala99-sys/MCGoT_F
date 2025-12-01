import { CheckCircle2, XCircle, Clock, AlertTriangle } from 'lucide-react';

export const statusConfig = {
    matched: {
        icon: CheckCircle2,
        label: 'ตรงกัน',
        className: 'bg-green-100 text-green-700 border-green-200',
        dotColor: 'bg-green-500',
    },
    unmatched: {
        icon: XCircle,
        label: 'ไม่ตรงกัน',
        className: 'bg-red-100 text-red-700 border-red-200',
        dotColor: 'bg-red-500',
    },
    pending: {
        icon: Clock,
        label: 'รอตรวจสอบ',
        className: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        dotColor: 'bg-yellow-500',
    },
    error: {
        icon: AlertTriangle,
        label: 'มีปัญหา',
        className: 'bg-orange-100 text-orange-700 border-orange-200',
        dotColor: 'bg-orange-500',
    },
};
