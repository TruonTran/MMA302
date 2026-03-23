/*
 convert phút -> giờ + phút
*/

export const formatTime = (minutes) => {

    const hour = Math.floor(minutes / 60);
    const min = minutes % 60;

    if (hour > 0 && min > 0) {
        return `${hour} hour(s) ${min} minute(s)`;
    }

    if (hour > 0) {
        return `${hour} hour(s)`;
    }

    return `${min} minute(s)`;
};