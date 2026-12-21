export const formatRelativeDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return "";

    const today = new Date();

    // Get the difference between calendar days
    const getDayNumber = (d) =>
        Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

    const diffDays = Math.round(
        (getDayNumber(today) - getDayNumber(date)) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) return "Today";

    if (diffDays === 1) return "Yesterday";

    if (diffDays > 1 && diffDays < 7) {
        return `${diffDays} days ago`;
    }

    return new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
    }).format(date);
};