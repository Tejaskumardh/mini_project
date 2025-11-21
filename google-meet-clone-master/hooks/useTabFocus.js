import { useEffect } from 'react';

const useTabFocus = () => {
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                console.warn("Tab switched or minimized!");
                alert("Warning: You switched tabs! Please stay on this tab.");
            }
        };

        const handleWindowBlur = () => {
            console.warn("Window lost focus!");
            // Optional: alert on blur as well, but visibilitychange is more reliable for tab switching
            // alert("Warning: Window lost focus!");
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        window.addEventListener("blur", handleWindowBlur);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("blur", handleWindowBlur);
        };
    }, []);
};

export default useTabFocus;
