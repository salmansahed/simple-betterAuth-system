import SignInForm from "@/components/SignInForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const SigninPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <SignInForm />
    </div>
  );
};

export default SigninPage;
