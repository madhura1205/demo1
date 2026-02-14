import SignupForm from "@/components/auth/SignupForm";
import AuthLayout from "@/components/auth/AuthLayout";

export default function SignupPage() {
    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join the safest student housing community."
        >
            <SignupForm />
        </AuthLayout>
    );
}
