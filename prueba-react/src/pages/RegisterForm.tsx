// src/pages/RegisterPage.tsx
import RegisterForm from "@/components/auth/RegisterForm";
import AuthLayout from "@/layouts/AuthLayout";

export default function RegisterPage() {
    return (
        <AuthLayout>
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Registro</h1>
                <p className="text-gray-500">Crea tu cuenta para comenzar</p>
            </div>
            <RegisterForm />
        </AuthLayout>
    );
}
