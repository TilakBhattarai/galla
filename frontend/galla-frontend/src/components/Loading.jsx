
const Loading = ({
    size = "md",
    className = "",
    fullScreen = false,
    message = "Loading...",
}) => {
    const sizes = {
        sm: "h-4 w-4 border-2",
        md: "h-5 w-5 border-2",
        lg: "h-8 w-8 border-[3px]",
        xl: "h-12 w-12 border-4",
    };

    const spinner = `inline-block animate-spin rounded-full border-current border-t-transparent ${sizes[size] || sizes.md} ${className}`;

    if (fullScreen) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fafaf8]">
                <div className="flex flex-col items-center gap-4">
                    <span
                        role="status"
                        aria-label={message}
                        className={`${spinner} text-[#004b29]`}
                    />

                    <p className="text-sm font-medium text-[#515b53]">
                        {message}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <span
            role="status"
            aria-label={message}
            className={spinner}
        />
    );
};

export default Loading;
