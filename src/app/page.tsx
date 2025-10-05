// src/app/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <BrainCircuit className="h-10 w-10 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to access your FeedbackAI Dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/dashboard" className="w-full">
            <Button className="w-full">
              {/* You can add a Google icon here later if you want */}
              Sign in with Google
            </Button>
          </Link>
          <p className="mt-4 text-center text-xs text-gray-500">
            By signing in, you agree to our Terms of Service.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}