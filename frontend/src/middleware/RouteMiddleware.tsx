import { type ReactNode, useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { onAuthChange } from "@/handlers/auth";
import type { User } from "@/types/user";

interface RouteGuardProps {
    children: ReactNode;
    access: "guest" | "auth";
}

export default function RouteMiddleware({
    children,
    access,
}: RouteGuardProps) {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [authChecked, setAuthChecked] = useState(false);
    const hasRedirected = useRef(false);

    useEffect(() => {
        return onAuthChange((currentUser) => {
            setUser(currentUser);
            setAuthChecked(true);
            hasRedirected.current = false;
        });
    }, []);

    useEffect(() => {
        if (!authChecked || hasRedirected.current) return;

        if (access === "guest" && user) {
            toast.warning("You are already logged in.");
            hasRedirected.current = true;
            navigate("/");
        } else if (access === "auth" && !user) {
            toast.warning("This page is for logged-in users only.");
            hasRedirected.current = true;
            navigate("/login");
        }
    }, [authChecked, access, user, navigate]);

    if (!authChecked) return null;

    return <>{children}</>;
}
