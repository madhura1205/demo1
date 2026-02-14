import LoginForm from "@/components/auth/LoginForm";
import AuthLayout from "@/components/auth/AuthLayout";

export default function LoginPage() {
    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Securely access your housing dashboard."
        >
            <LoginForm />
        </AuthLayout>
    );
}
